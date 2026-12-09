'use strict';

const { z } = require('zod');
const { retrieve, createResponder, makeCard } = require('./dining-rag.cjs');
const { createDiningIndex } = require('./dining-index.cjs');
const { createIntentRouter, retrievePlanned } = require('./dining-intent.cjs');

const input = z.object({
  query: z.string().min(1).max(300),
  previous: z.unknown().optional(),
  previousSources: z.array(z.string()).max(4).default([]),
  preset: z.boolean().default(false),
});
const evidence = z.object({
  result: z.object({ kind: z.string(), filters: z.unknown(), response: z.unknown() }),
  cards: z.array(z.unknown()).max(5),
  groups: z.array(z.unknown()),
  matched: z.number().int().nonnegative(),
});
const intentSchema=z.object({source:z.enum(['local','model','fallback']),plan:z.unknown().optional(),usage:z.unknown().optional(),needsClarification:z.boolean().optional()});
const understood = z.object({query:z.string(),previousSources:z.array(z.string()),start:z.number(),baseline:evidence,intent:intentSchema});
const prepared = z.object({query:z.string(),start:z.number(),lookup:evidence,intent:intentSchema});
const output = z.object({ filters: z.unknown(), response: z.object({ rag: z.record(z.string(), z.unknown()) }).passthrough() });
const id = 'flow2-dining-rag';

function createMastraRag(catalogue, options={}, engine=require('@mastra/core/workflows')) {
  const {createStep,createWorkflow}=engine;
  const lookup = createDiningIndex(catalogue);
  const byId = new Map(catalogue.restaurants.map(record => [record.id, record]));
  const respond = createResponder(catalogue, options);
  const route = createIntentRouter(catalogue,options);
  const understandQuestion = createStep({
    id:'understand-question',inputSchema:input,outputSchema:understood,
    execute:async ({inputData})=>{
      const {query,previous,previousSources,preset}=inputData;
      const start=(options.clock??Date.now)();
      const baseline=retrieve(query,previous,preset,catalogue,{lookup,previousSources,byId});
      const intent=await route(inputData,baseline);
      const {result:{kind,filters,response},cards,groups,matched}=baseline;
      return {query,previousSources,start,intent,baseline:{result:{kind,filters,response},cards,groups,matched}};
    },
  });
  const retrieveEvidence = createStep({
    id: 'retrieve-evidence', inputSchema: understood, outputSchema: prepared,
    execute: async ({ inputData: {query,previousSources,start,intent,baseline} }) => {
      if(intent.plan)return {query,start,intent,lookup:retrievePlanned(query,intent.plan,catalogue,{lookup,previousSources,byId,makeCard})};
      if(intent.needsClarification){
        const text=/[\u3400-\u9fff]/.test(query)?'暫時未能確認你想點樣收窄搜尋。可唔可以講清楚地區同想要／唔想要嘅菜式？':'I couldn’t pin down those search conditions. Can you name the areas and any cuisines you want to include or avoid?';
        return {query,start,intent,lookup:{result:{kind:'unsupported',filters:baseline.result.filters,response:{role:'assistant',text,sources:[],catalogueVersion:catalogue.metadata.version}},cards:[],groups:[],matched:0}};
      }
      return {query,start,intent,lookup:baseline};
    },
  });
  const answerFromEvidence = createStep({
    id: 'answer-from-evidence', inputSchema: prepared, outputSchema: output,
    execute: async ({ inputData }) => respond(inputData),
  });
  const workflow = createWorkflow({ id, inputSchema: input, outputSchema: output, options: {autoRestartActiveRuns:false} })
    .then(understandQuestion)
    .then(retrieveEvidence)
    .then(answerFromEvidence)
    .commit();

  return async (request) => {
    const run = await workflow.createRun();
    const result = await run.start({ inputData: request });
    if (result.status !== 'success') throw Error('dining_workflow_failed');
    const { filters, response } = result.result;
    const steps = [understandQuestion.id,retrieveEvidence.id,answerFromEvidence.id];
    const intent=result.steps[understandQuestion.id]?.output?.intent;
    const interpretation=intent?{source:intent.source,plan:intent.plan,usage:intent.usage}:undefined;
    return { filters, response:{...response,rag:{...response.rag,interpretation,workflow:{engine:'Mastra',id,steps}}} };
  };
}

module.exports = { createMastraRag };
