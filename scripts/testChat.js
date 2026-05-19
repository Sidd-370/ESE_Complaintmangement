const fetch = global.fetch || require('node-fetch');
const API = 'http://localhost:5000/api';
const token = (async ()=>{
  // create a quick test user or login existing smoke user
  try{
    const signup = await fetch(`${API}/auth/signup`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name:'Chat Tester', email:`chat_tester_${Date.now()}@example.com`, password:'TestPass123!'})});
    const j = await signup.json().catch(()=>null);
    return j && j.token ? j.token : null;
  }catch(e){return null}
})();

(async function(){
  const t = await token;
  if(!t){
    console.error('Could not obtain token');
    process.exit(2);
  }
  const chatRes = await fetch(`${API}/ai/chat`, {method:'POST', headers:{'Content-Type':'application/json','Authorization':`Bearer ${t}`}, body: JSON.stringify({message:'Hello, can you help summarize what I should do about a water leak?'})});
  const chatBody = await chatRes.json().catch(()=>null);
  console.log('CHAT_STATUS', chatRes.status);
  console.log('CHAT_BODY', chatBody);

  const historyRes = await fetch(`${API}/ai/chat/history`, {method:'GET', headers:{'Authorization':`Bearer ${t}`}});
  const historyBody = await historyRes.json().catch(()=>null);
  console.log('HISTORY_STATUS', historyRes.status);
  console.log('HISTORY_BODY', historyBody);
})();
