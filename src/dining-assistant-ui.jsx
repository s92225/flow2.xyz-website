import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import {
  AssistantRuntimeProvider,
  ComposerPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
  useExternalStoreRuntime,
} from "@assistant-ui/react";

const icons = {
  send: "M12 19V5m-6 6 6-6 6 6",
  plus: "M12 5v14M5 12h14",
  close: "m6 6 12 12M6 18 18 6",
  link: "M7 17 17 7M8 7h9v9",
  sidebar: "M4 5h16v14H4zM10 5v14",
  chat: "M4 4h16v12H9l-5 4z",
  book: "M4 5h6l2 2 2-2h6v13h-6l-2 2-2-2H4zM12 7v13",
  down: "M12 5v14m-5-5 5 5 5-5",
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

function toThreadMessage({ id, role, text, sources, rag }) {
  const message = { id, role, content: [{ type: "text", text }] };
  return role === "assistant"
    ? { ...message, metadata: { custom: { sources, rag } } }
    : message;
}

const messageParts = {
  Text: ({ text }) => <p className="dining-aui-message-text">{text}</p>,
};


const statuses = {
  counted: "全庫直接點算",
  record_lookup: "直接核對牌照",
  generated: "DeepSeek 已生成",
  local_fallback: "本機搜尋備援",
  no_evidence: "未生成推薦",
};
const causes = {
  authentication: "DeepSeek 暫時未能認證。",
  balance: "DeepSeek 帳戶餘額不足。",
  rate_limited: "DeepSeek 暫時限制請求。",
  provider: "DeepSeek 暫時未能回應。",
  validation: "模型回覆未通過引用核對。",
  connection: "暫時未能連接 DeepSeek。",
  not_configured: "呢個環境未啟用 DeepSeek。",
  busy: "另一個 AI 查詢處理中。",
  limit: "已達到預覽用量上限。",
  endpoint: "RAG 服務暫時未能回應。",
};

function RagTrace({ trace, onSource }) {
  const { status, model, matched, contextCount, sentCount, total, evidence, filters, cited, cause, usage, source, workflow, interpretation } = trace;
  const understoodBy=interpretation?.source==='model'?'DeepSeek 整理搜尋條件':interpretation?.source==='fallback'?'本機備援檢索':'本機直接處理';
  const plan=interpretation?.plan;
  if (status === "counted") {
    return (
      <details className="dining-rag-trace" data-status="counted">
        <summary><span>點算來源</span><span>{Number(matched).toLocaleString("en-HK")} 筆 · 資料庫點算</span></summary>
        <ol className="dining-rag-steps">
          <li>
            <strong>直接點算全庫</strong>
            <p>按指定地區同條件，由 {Number(total).toLocaleString("en-HK")} 筆食肆牌照中點算所有相符記錄，唔係計推薦結果。</p>
            {interpretation?.source==='model' ? <p>DeepSeek 只用嚟理解問題，數字由資料庫計算。</p> : <p>今次冇呼叫 AI。</p>}
            {filters.length > 0 && <ul className="dining-rag-filters">
              {filters.map(({district,cuisine,count},index)=><li key={index}>{district||"全港"}{cuisine ? " · "+cuisine : ""}（{Number(count).toLocaleString("en-HK")} 筆）</li>)}
            </ul>}
            {source && <p><a href={source} target="_blank" rel="noopener noreferrer">查看食環署牌照資料來源 ↗</a></p>}
          </li>
        </ol>
      </details>
    );
  }
  return (
    <details className="dining-rag-trace" data-status={status}>
      <summary><span>{workflow?.engine === "Mastra" ? "RAG 流程 · Mastra" : "RAG 流程"}</span><span>{matched} 筆相符 · {statuses[status]}</span></summary>
      <ol className="dining-rag-steps">
        {interpretation && <li><strong>理解問題</strong><p>{understoodBy}。{plan?.exclude?.length>0&&<>排除：{plan.exclude.join("、")}。</>}</p></li>}
        <li>
          <strong>檢索</strong>
          <p>喺 {Number(total).toLocaleString("en-HK")} 筆記錄搵到 {Number(matched).toLocaleString("en-HK")} 筆相符，揀出 {contextCount} 筆證據。</p>
          {filters.length > 0 && <ul className="dining-rag-filters">
            {filters.map(({district,cuisine,count},index)=><li key={index}>{district||"所有已收錄地區"}{cuisine ? " · "+cuisine : ""}（{count} 筆）</li>)}
          </ul>}
        </li>
        <li>
          <strong>加入證據</strong>
          {status === "generated" ? <p>只送出本次問題同以下 {sentCount} 筆公開記錄，冇送聊天歷史。</p>
            : <p>{status === "no_evidence" ? "現有資料唔足以作答；冇將餐廳記錄交畀模型生成。" : "今次只顯示本機結果。"}</p>}
          {evidence.length > 0 && (
            <ul className="dining-rag-evidence">
              {evidence.map(({ref,id,name,district,cuisine})=>(
                <li key={id}><button type="button" onClick={event=>onSource(id,event.currentTarget)}>
                  <span>[{ref}] {name}</span><small>{district} · {cuisine}</small><Icon name="link" />
                </button></li>
              ))}
            </ul>
          )}
        </li>
        <li>
          <strong>生成同核對引用</strong>
          <p>{status === "generated"
            ? <>{model} 生成摘要；已核對 {cited.length} 筆引用。餐廳欄位及連結直接取自知識庫。{usage?.input > 0 && <> 用量：{usage.input} input / {usage.output} output tokens。</>}</>
            : status === "record_lookup" ? "由知識庫直接顯示牌照地址，冇用模型生成地址。" : causes[cause]||"未使用 AI 生成內容。"}</p>
        </li>
      </ol>
    </details>
  );
}

function DiningMessage({ message, onSource }) {
  const {sources,rag} = message.role === "assistant" ? message.metadata.custom : {};
  const parts = useMemo(() => {
    if (!sources?.length || !rag?.cited?.length) return messageParts;
    const references = new Map(rag.evidence.filter(card =>
      rag.cited.includes(card.ref) && sources.some(source => source.id === card.id)).map(card => [String(card.ref),card]));
    return {
      Text: ({ text }) => <p className="dining-aui-message-text">{text.split(/(\[\d+\])/).map((part, index) => {
        const card = part.startsWith("[") && references.get(part.slice(1,-1));
        return card ? <button key={index} type="button" className="dining-aui-inline-cite" aria-label={`引用 ${card.ref}：${card.name}`}
          onClick={event => onSource(card.id,event.currentTarget)}>{part}</button> : part;
      })}</p>,
    };
  }, [sources,rag,onSource]);
  if (message.content.length === 0) return null;
  return (
    <MessagePrimitive.Root className="dining-aui-message" data-role={message.role}>
      <span className="sr-only">{message.role === "user" ? "你的問題：" : "餐廳助手："}</span>
      <MessagePrimitive.Parts components={parts} />
      {sources?.length > 0 && (
        <ul className="dining-aui-sources" aria-label="餐廳來源">
          {sources.map(({ id, name }) => {
            const ref = rag?.evidence.find(item => item.id === id)?.ref;
            return <li key={id}>
              <button type="button" className="dining-aui-source" onClick={event => onSource(id, event.currentTarget)}>
                <span>{ref ? "[" + ref + "] " : ""}{name}</span><small>來源</small><Icon name="link" />
              </button>
            </li>;
          })}
        </ul>
      )}
      {rag && <RagTrace trace={rag} onSource={onSource} />}
    </MessagePrimitive.Root>
  );
}

function DiningThread({ messages, pending, prompts, onAsk, onSource, count, importedAt, focusComposer, ragEnabled, territory }) {
  const empty = messages.length === 0;
  const runtime = useExternalStoreRuntime({
    messages,
    convertMessage: toThreadMessage,
    isRunning: pending,
    isSendDisabled: pending,
    onNew: async message => {
      const query = message.content.filter(part => part.type === "text").map(part => part.text).join("\n").trim();
      if (query) onAsk(query, false);
    },
  });

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <ThreadPrimitive.Root className="dining-aui-thread" data-empty={empty}>
        <ThreadPrimitive.Viewport className="dining-aui-log" role="log" aria-label="餐廳搜尋對話" aria-live="polite">
          <ThreadPrimitive.Empty>
            <div className="dining-aui-intro">
              <h3>今日想搵咩餐廳？</h3>
              {ragEnabled && <p>{territory ? "搜尋全港 18 區牌照記錄，再由 DeepSeek 整理有來源嘅答案。" : "從餐廳資料庫檢索，再由 DeepSeek 整理有來源嘅答案。"}</p>}
            </div>
          </ThreadPrimitive.Empty>
          <ThreadPrimitive.Messages>
            {({ message }) => <DiningMessage message={message} onSource={onSource} />}
          </ThreadPrimitive.Messages>
          {pending && <p className="dining-aui-pending" role="status">{ragEnabled ? "檢索知識庫並整理引用…" : "正在整理來源記錄…"}</p>}
          {!empty && (
            <ThreadPrimitive.ScrollToBottom className="dining-aui-scroll-bottom" aria-label="跳到最新訊息">
              <Icon name="down" />
            </ThreadPrimitive.ScrollToBottom>
          )}
        </ThreadPrimitive.Viewport>
        <div className="dining-aui-footer">
          <ComposerPrimitive.Root className="dining-aui-composer" aria-label="餐廳搜尋">
            <ComposerPrimitive.Input
              ref={focusComposer}
              aria-label="輸入餐廳問題"
              placeholder="輸入餐廳、地區或菜式…"
              autoComplete="off"
              enterKeyHint="send"
              maxLength={300}
              maxRows={3}
              readOnly={pending}
              cancelOnEscape={false}
              addAttachmentOnPaste={false}
            />
            <div className="dining-aui-compose-actions">
              <span><Icon name="book" /> {ragEnabled ? "RAG · DeepSeek" : "本機知識庫"} <span aria-hidden="true">·</span> {Number(count).toLocaleString("en-HK")} 筆記錄</span>
              <ComposerPrimitive.Send aria-label="送出餐廳問題"><Icon name="send" /></ComposerPrimitive.Send>
            </div>
          </ComposerPrimitive.Root>
          {empty && (
            <div className="dining-aui-suggestions" role="group" aria-label="試試這些搜尋">
              {prompts.map(query => (
                <button key={query} type="button" disabled={pending} onClick={() => {
                  focusComposer.current?.focus({ preventScroll: true });
                  onAsk(query, true);
                }}>{query}</button>
              ))}
            </div>
          )}
          <p className="dining-aui-footnote">食環署與 OpenStreetMap · 匯入 {importedAt} · 非即時資料</p>
          {ragEnabled && empty && <p className="dining-aui-footnote">DeepSeek 可協助理解問題，撰寫時最多用 5 筆公開記錄；唔會傳送完整對話。請勿輸入個人資料。</p>}
        </div>
      </ThreadPrimitive.Root>
    </AssistantRuntimeProvider>
  );
}

const smallScreen = matchMedia("(max-width: 680px)");
const isSmallScreen = () => smallScreen.matches;
function subscribeToScreen(listener) {
  smallScreen.addEventListener("change", listener);
  return () => smallScreen.removeEventListener("change", listener);
}

function DiningWorkspace({ activeThread, activeTitle, threads, onNewThread, onSelectThread, ...thread }) {
  const [sidebar, setSidebar] = useState("auto");
  const composer = useRef(null);
  const sidebarToggle = useRef(null);
  const closeButton = useRef(null);
  const mobile = useSyncExternalStore(subscribeToScreen, isSmallScreen);
  useEffect(() => {
    if (document.activeElement?.id === "dining-chat-panel") closeButton.current?.focus({ preventScroll: true });
  }, []);

  function collapseOnMobile() {
    if (mobile) {
      setSidebar("closed");
      sidebarToggle.current?.focus({ preventScroll: true });
    }
  }
  const sidebarVisible = sidebar === "open" || (sidebar === "auto" && !mobile);

  return (
    <div className="dining-aui-shell" data-sidebar={sidebar} onKeyDown={event => {
      if (mobile && sidebarVisible && event.key === "Escape") {
        event.preventDefault();
        collapseOnMobile();
      }
    }}>
      <header className="dining-aui-bar">
        <button ref={sidebarToggle} type="button" className="dining-aui-icon" aria-label="切換對話清單"
          aria-controls="dining-aui-sidebar" aria-expanded={sidebarVisible}
          onClick={() => setSidebar(sidebarVisible ? "closed" : "open")}><Icon name="sidebar" /></button>
        <h2 className="dining-aui-title">{activeTitle}</h2>
        <button type="button" className="dining-aui-icon" data-dining-view="library" aria-label="查看資料庫" title="查看資料庫"><Icon name="book" /></button>
        <button type="button" ref={closeButton} className="dining-aui-icon" id="close-dining-chat" aria-label="收起餐廳助手" title="收起餐廳助手"><Icon name="close" /></button>
      </header>
      <aside className="dining-aui-sidebar" id="dining-aui-sidebar" aria-label="餐廳助手對話">
        <div className="dining-aui-brand"><Icon name="chat" /> <strong>TABLE 助手</strong></div>
        <div className="dining-aui-sidebar-content">
          <button className="dining-aui-new" type="button" onClick={() => { onNewThread(); collapseOnMobile(); }} disabled={thread.pending}>
            <Icon name="plus" /> 新對話
          </button>
          {threads.length > 0 && (
            <nav aria-label="最近對話" className="dining-aui-history">
              <p>最近對話</p>
              {threads.map(({ id, title }) => (
                <button key={id} type="button" aria-current={id === activeThread ? "true" : undefined}
                  onClick={() => { onSelectThread(id); collapseOnMobile(); }} disabled={thread.pending}>{title}</button>
              ))}
            </nav>
          )}
        </div>
      </aside>
      <button type="button" className="dining-aui-drawer-shade" aria-label="關閉對話清單" tabIndex={-1}
        onClick={() => { setSidebar("closed"); sidebarToggle.current?.focus({ preventScroll: true }); }} />
      <DiningThread key={activeThread} {...thread} focusComposer={composer} />
    </div>
  );
}

export function mountDiningAssistant(element, options, state) {
  const root = createRoot(element);
  const update = next => root.render(<DiningWorkspace {...options} {...next} />);
  update(state);
  return { update, unmount: () => root.unmount() };
}
