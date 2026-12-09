import {makeNavigation} from './navigation.js';

let navigation;
self.onmessage=({data})=>{
 if(data.fit){navigation=makeNavigation(data.fit,data.boxes);return}
 try{self.postMessage({id:data.id,path:navigation.path(data.from,data.to,data.open)})}
 catch{self.postMessage({id:data.id,failed:true})}
};
