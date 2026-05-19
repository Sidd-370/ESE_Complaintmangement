const API = 'http://localhost:5000/api';
const NAME = 'Smoke Tester';
const EMAIL = `smoke_${Date.now()}@example.com`;
const PASSWORD = 'TestPass123!';

async function jsonFetch(url, opts = {}) {
  const res = await fetch(url, opts);
  const text = await res.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch(e) { body = text; }
  return { ok: res.ok, status: res.status, body };
}

(async function run(){
  try {
    console.log(JSON.stringify({step:'start', api:API, email:EMAIL}));

    // Signup
    let resp = await jsonFetch(`${API}/auth/signup`, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ name: NAME, email: EMAIL, password: PASSWORD })
    });
    console.log(JSON.stringify({step:'signup', ok:resp.ok, status:resp.status, body:resp.body}));

    let token = resp.body && resp.body.token ? resp.body.token : null;

    // If no token, try login
    if (!token) {
      resp = await jsonFetch(`${API}/auth/login`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ email: EMAIL, password: PASSWORD })
      });
      console.log(JSON.stringify({step:'login', ok:resp.ok, status:resp.status, body:resp.body}));
      token = resp.body && resp.body.token ? resp.body.token : null;
    }

    if (!token) {
      console.error(JSON.stringify({step:'auth_failed'}));
      process.exit(2);
    }

    // Create complaint
    resp = await jsonFetch(`${API}/complaints`, {
      method: 'POST',
      headers: {'Content-Type':'application/json','Authorization':`Bearer ${token}`},
      body: JSON.stringify({ name: 'John Doe', email: 'john@example.com', title: 'Test Complaint', description: 'This is a test complaint', category: 'Test', location: 'Testville' })
    });
    console.log(JSON.stringify({step:'create', ok:resp.ok, status:resp.status, body:resp.body}));
    const cid = resp.body && resp.body._id ? resp.body._id : null;

    // List complaints
    resp = await jsonFetch(`${API}/complaints`, { headers: {'Authorization':`Bearer ${token}`} });
    console.log(JSON.stringify({step:'list', ok:resp.ok, status:resp.status, count: Array.isArray(resp.body)?resp.body.length:null}));

    // Update status
    if (cid) {
      resp = await jsonFetch(`${API}/complaints/${cid}`, {
        method: 'PUT',
        headers: {'Content-Type':'application/json','Authorization':`Bearer ${token}`},
        body: JSON.stringify({ status: 'In Progress' })
      });
      console.log(JSON.stringify({step:'update', ok:resp.ok, status:resp.status, body:resp.body}));

      // AI analyze
      resp = await jsonFetch(`${API}/ai/analyze`, {
        method: 'POST',
        headers: {'Content-Type':'application/json','Authorization':`Bearer ${token}`},
        body: JSON.stringify({ complaintId: cid })
      });
      console.log(JSON.stringify({step:'ai', ok:resp.ok, status:resp.status, body:resp.body}));

      // Delete
      resp = await jsonFetch(`${API}/complaints/${cid}`, {
        method: 'DELETE',
        headers: {'Authorization':`Bearer ${token}`}
      });
      console.log(JSON.stringify({step:'delete', ok:resp.ok, status:resp.status, body:resp.body}));
    } else {
      console.log(JSON.stringify({step:'skip_ops_no_cid'}));
    }

    console.log(JSON.stringify({step:'done'}));
    process.exit(0);
  } catch (err) {
    console.error(JSON.stringify({step:'error', message:err.message, stack: err.stack}));
    process.exit(1);
  }
})();
