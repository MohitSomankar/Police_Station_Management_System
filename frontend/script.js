const API = 'http://localhost:3000';

function showSection(name) {
  const content = document.getElementById('content');
  if (name === 'officers') loadOfficers(content);
  else if (name === 'cases') loadCases(content);
  else if (name === 'victims') loadVictims(content);
  else if (name === 'suspects') loadSuspects(content);
  else if (name === 'reports') loadReports(content);
}

// ============ OFFICERS ============
async function loadOfficers(el) {
  const data = await fetch(`${API}/officers`).then(r => r.json());
  window.officerData = data;
  el.innerHTML = `
    <p class="section-title">👮 Officers</p>

    <div class="search-box">
      <input id="search-officer" 
        placeholder="🔍 Search by Name, ID or Rank..." 
        oninput="searchOfficers()" />
    </div>

    <div class="form-box">
      <h3>Add Officer</h3>
      <input id="o_id" placeholder="Officer ID" />
      <input id="o_name" placeholder="Name" />
      <input id="o_doj" type="date" />
      <input id="o_rank" placeholder="Rank" />
      <input id="o_addr" placeholder="Address" />
      <input id="o_sid" placeholder="Station ID" value="1" />
      <button onclick="addOfficer()">Add Officer</button>
    </div>

    <div class="form-box" id="edit-officer-box" 
      style="display:none; border:2px solid #e94560;">
      <h3>✏️ Edit Officer</h3>
      <input id="eo_id" disabled />
      <input id="eo_name" placeholder="Name" />
      <input id="eo_doj" type="date" />
      <input id="eo_rank" placeholder="Rank" />
      <input id="eo_addr" placeholder="Address" />
      <button onclick="updateOfficer()">Update Officer</button>
      <button onclick="cancelEditOfficer()" 
        style="background:#555;margin-left:10px;">Cancel</button>
    </div>

    <div id="officer-table">
      ${renderOfficerTable(data)}
    </div>`;
}

function renderOfficerTable(data) {
  if (data.length === 0) {
    return `<p class="no-result">❌ No officers found!</p>`;
  }
  return `
    <table>
      <tr>
        <th>ID</th><th>Name</th><th>DOJ</th>
        <th>Rank</th><th>Address</th><th>Action</th>
      </tr>
      ${data.map(o => `
        <tr>
          <td>${o.Officer_ID}</td>
          <td>${o.Name}</td>
          <td>${o.DOJ?.split('T')[0]}</td>
          <td>${o.Rank_Name}</td>
          <td>${o.Address}</td>
          <td>
            <button class="edit-btn" onclick="editOfficer(
              ${o.Officer_ID},'${o.Name}',
              '${o.DOJ?.split('T')[0]}',
              '${o.Rank_Name}','${o.Address}'
            )">Edit</button>
            <button class="del-btn" 
              onclick="deleteOfficer(${o.Officer_ID})">Delete</button>
          </td>
        </tr>`).join('')}
    </table>`;
}

async function searchOfficers() {
  const query = document.getElementById('search-officer').value.trim();
  if (query === '') {
    document.getElementById('officer-table').innerHTML = 
      renderOfficerTable(window.officerData);
    return;
  }
  const data = await fetch(`${API}/officers/search/${query}`)
    .then(r => r.json());
  document.getElementById('officer-table').innerHTML = 
    renderOfficerTable(data);
}

function editOfficer(id, name, doj, rank, addr) {
  document.getElementById('edit-officer-box').style.display = 'block';
  document.getElementById('eo_id').value = id;
  document.getElementById('eo_name').value = name;
  document.getElementById('eo_doj').value = doj;
  document.getElementById('eo_rank').value = rank;
  document.getElementById('eo_addr').value = addr;
}

function cancelEditOfficer() {
  document.getElementById('edit-officer-box').style.display = 'none';
}

async function updateOfficer() {
  const id = document.getElementById('eo_id').value;
  const body = {
    Name: document.getElementById('eo_name').value,
    DOJ: document.getElementById('eo_doj').value,
    Rank_Name: document.getElementById('eo_rank').value,
    Address: document.getElementById('eo_addr').value
  };
  await fetch(`${API}/officers/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  loadOfficers(document.getElementById('content'));
}

async function addOfficer() {
  const body = {
    Officer_ID: document.getElementById('o_id').value,
    Name: document.getElementById('o_name').value,
    DOJ: document.getElementById('o_doj').value,
    Rank_Name: document.getElementById('o_rank').value,
    Address: document.getElementById('o_addr').value,
    Station_ID: document.getElementById('o_sid').value
  };
  await fetch(`${API}/officers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  loadOfficers(document.getElementById('content'));
}

async function deleteOfficer(id) {
  if (confirm('Delete this officer?')) {
    await fetch(`${API}/officers/${id}`, { method: 'DELETE' });
    loadOfficers(document.getElementById('content'));
  }
}

// ============ CASES ============
async function loadCases(el) {
  const data = await fetch(`${API}/cases`).then(r => r.json());
  window.caseData = data;
  el.innerHTML = `
    <p class="section-title">📁 Cases</p>

    <div class="search-box">
      <input id="search-case" 
        placeholder="🔍 Search by Description, FIR or ID..." 
        oninput="searchCases()" />
    </div>

    <div class="form-box">
      <h3>Add Case</h3>
      <input id="c_id" placeholder="Case ID" />
      <input id="c_desc" placeholder="Description" />
      <input id="c_date" type="date" />
      <input id="c_fir" placeholder="FIR Number" />
      <input id="c_sid" placeholder="Station ID" value="1" />
      <button onclick="addCase()">Add Case</button>
    </div>

    <div class="form-box" id="edit-case-box" 
      style="display:none; border:2px solid #e94560;">
      <h3>✏️ Edit Case</h3>
      <input id="ec_id" disabled />
      <input id="ec_desc" placeholder="Description" />
      <input id="ec_date" type="date" />
      <input id="ec_fir" placeholder="FIR Number" />
      <button onclick="updateCase()">Update Case</button>
      <button onclick="cancelEditCase()" 
        style="background:#555;margin-left:10px;">Cancel</button>
    </div>

    <div id="case-table">
      ${renderCaseTable(data)}
    </div>`;
}

function renderCaseTable(data) {
  if (data.length === 0) {
    return `<p class="no-result">❌ No cases found!</p>`;
  }
  return `
    <table>
      <tr>
        <th>ID</th><th>Description</th>
        <th>Date Filed</th><th>FIR No</th><th>Action</th>
      </tr>
      ${data.map(c => `
        <tr>
          <td>${c.Case_ID}</td>
          <td>${c.Description}</td>
          <td>${c.Date_Filed?.split('T')[0]}</td>
          <td>${c.FIR_No}</td>
          <td>
            <button class="edit-btn" onclick="editCase(
              ${c.Case_ID},'${c.Description}',
              '${c.Date_Filed?.split('T')[0]}',
              '${c.FIR_No}'
            )">Edit</button>
            <button class="del-btn" 
              onclick="deleteCase(${c.Case_ID})">Delete</button>
          </td>
        </tr>`).join('')}
    </table>`;
}

async function searchCases() {
  const query = document.getElementById('search-case').value.trim();
  if (query === '') {
    document.getElementById('case-table').innerHTML = 
      renderCaseTable(window.caseData);
    return;
  }
  const data = await fetch(`${API}/cases/search/${query}`)
    .then(r => r.json());
  document.getElementById('case-table').innerHTML = 
    renderCaseTable(data);
}

function editCase(id, desc, date, fir) {
  document.getElementById('edit-case-box').style.display = 'block';
  document.getElementById('ec_id').value = id;
  document.getElementById('ec_desc').value = desc;
  document.getElementById('ec_date').value = date;
  document.getElementById('ec_fir').value = fir;
}

function cancelEditCase() {
  document.getElementById('edit-case-box').style.display = 'none';
}

async function updateCase() {
  const id = document.getElementById('ec_id').value;
  const body = {
    Description: document.getElementById('ec_desc').value,
    Date_Filed: document.getElementById('ec_date').value,
    FIR_No: document.getElementById('ec_fir').value
  };
  await fetch(`${API}/cases/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  loadCases(document.getElementById('content'));
}

async function addCase() {
  const body = {
    Case_ID: document.getElementById('c_id').value,
    Description: document.getElementById('c_desc').value,
    Date_Filed: document.getElementById('c_date').value,
    FIR_No: document.getElementById('c_fir').value,
    Station_ID: document.getElementById('c_sid').value
  };
  await fetch(`${API}/cases`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  loadCases(document.getElementById('content'));
}

async function deleteCase(id) {
  if (confirm('Delete this case?')) {
    await fetch(`${API}/cases/${id}`, { method: 'DELETE' });
    loadCases(document.getElementById('content'));
  }
}

// ============ VICTIMS ============
async function loadVictims(el) {
  const data = await fetch(`${API}/victims`).then(r => r.json());
  window.victimData = data;
  el.innerHTML = `
    <p class="section-title">🧍 Victims</p>

    <div class="search-box">
      <input id="search-victim" 
        placeholder="🔍 Search by Name or ID..." 
        oninput="searchVictims()" />
    </div>

    <div class="form-box">
      <h3>Add Victim</h3>
      <input id="v_id" placeholder="Victim ID" />
      <input id="v_name" placeholder="Name" />
      <input id="v_addr" placeholder="Address" />
      <input id="v_cid" placeholder="Case ID" />
      <button onclick="addVictim()">Add Victim</button>
    </div>

    <div class="form-box" id="edit-victim-box" 
      style="display:none; border:2px solid #e94560;">
      <h3>✏️ Edit Victim</h3>
      <input id="ev_id" disabled />
      <input id="ev_name" placeholder="Name" />
      <input id="ev_addr" placeholder="Address" />
      <input id="ev_cid" placeholder="Case ID" />
      <button onclick="updateVictim()">Update Victim</button>
      <button onclick="cancelEditVictim()" 
        style="background:#555;margin-left:10px;">Cancel</button>
    </div>

    <div id="victim-table">
      ${renderVictimTable(data)}
    </div>`;
}

function renderVictimTable(data) {
  if (data.length === 0) {
    return `<p class="no-result">❌ No victims found!</p>`;
  }
  return `
    <table>
      <tr><th>ID</th><th>Name</th><th>Address</th><th>Case ID</th><th>Action</th></tr>
      ${data.map(v => `
        <tr>
          <td>${v.Victim_ID}</td>
          <td>${v.Name}</td>
          <td>${v.Address}</td>
          <td>${v.Case_ID}</td>
          <td>
            <button class="edit-btn" onclick="editVictim(
              ${v.Victim_ID},'${v.Name}',
              '${v.Address}',${v.Case_ID}
            )">Edit</button>
          </td>
        </tr>`).join('')}
    </table>`;
}

async function searchVictims() {
  const query = document.getElementById('search-victim').value.trim();
  if (query === '') {
    document.getElementById('victim-table').innerHTML = 
      renderVictimTable(window.victimData);
    return;
  }
  const data = await fetch(`${API}/victims/search/${query}`)
    .then(r => r.json());
  document.getElementById('victim-table').innerHTML = 
    renderVictimTable(data);
}

function editVictim(id, name, addr, cid) {
  document.getElementById('edit-victim-box').style.display = 'block';
  document.getElementById('ev_id').value = id;
  document.getElementById('ev_name').value = name;
  document.getElementById('ev_addr').value = addr;
  document.getElementById('ev_cid').value = cid;
}

function cancelEditVictim() {
  document.getElementById('edit-victim-box').style.display = 'none';
}

async function updateVictim() {
  const id = document.getElementById('ev_id').value;
  const body = {
    Name: document.getElementById('ev_name').value,
    Address: document.getElementById('ev_addr').value,
    Case_ID: document.getElementById('ev_cid').value
  };
  await fetch(`${API}/victims/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  loadVictims(document.getElementById('content'));
}

async function addVictim() {
  const body = {
    Victim_ID: document.getElementById('v_id').value,
    Name: document.getElementById('v_name').value,
    Address: document.getElementById('v_addr').value,
    Case_ID: document.getElementById('v_cid').value
  };
  await fetch(`${API}/victims`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  loadVictims(document.getElementById('content'));
}

// ============ SUSPECTS ============
async function loadSuspects(el) {
  const data = await fetch(`${API}/suspects`).then(r => r.json());
  window.suspectData = data;
  el.innerHTML = `
    <p class="section-title">🕵️ Suspects</p>

    <div class="search-box">
      <input id="search-suspect" 
        placeholder="🔍 Search by Name, Charges or ID..." 
        oninput="searchSuspects()" />
    </div>

    <div class="form-box">
      <h3>Add Suspect</h3>
      <input id="s_id" placeholder="Suspect ID" />
      <input id="s_name" placeholder="Name" />
      <input id="s_addr" placeholder="Address" />
      <input id="s_contact" placeholder="Contact" />
      <input id="s_charges" placeholder="Charges" />
      <input id="s_cid" placeholder="Case ID" />
      <button onclick="addSuspect()">Add Suspect</button>
    </div>

    <div class="form-box" id="edit-suspect-box" 
      style="display:none; border:2px solid #e94560;">
      <h3>✏️ Edit Suspect</h3>
      <input id="es_id" disabled />
      <input id="es_name" placeholder="Name" />
      <input id="es_addr" placeholder="Address" />
      <input id="es_contact" placeholder="Contact" />
      <input id="es_charges" placeholder="Charges" />
      <input id="es_cid" placeholder="Case ID" />
      <button onclick="updateSuspect()">Update Suspect</button>
      <button onclick="cancelEditSuspect()" 
        style="background:#555;margin-left:10px;">Cancel</button>
    </div>

    <div id="suspect-table">
      ${renderSuspectTable(data)}
    </div>`;
}

function renderSuspectTable(data) {
  if (data.length === 0) {
    return `<p class="no-result">❌ No suspects found!</p>`;
  }
  return `
    <table>
      <tr>
        <th>ID</th><th>Name</th><th>Address</th>
        <th>Contact</th><th>Charges</th><th>Case ID</th><th>Action</th>
      </tr>
      ${data.map(s => `
        <tr>
          <td>${s.Suspect_ID}</td>
          <td>${s.Name}</td>
          <td>${s.Address}</td>
          <td>${s.Contact}</td>
          <td>${s.Charges}</td>
          <td>${s.Case_ID}</td>
          <td>
            <button class="edit-btn" onclick="editSuspect(
              ${s.Suspect_ID},'${s.Name}','${s.Address}',
              '${s.Contact}','${s.Charges}',${s.Case_ID}
            )">Edit</button>
          </td>
        </tr>`).join('')}
    </table>`;
}

async function searchSuspects() {
  const query = document.getElementById('search-suspect').value.trim();
  if (query === '') {
    document.getElementById('suspect-table').innerHTML = 
      renderSuspectTable(window.suspectData);
    return;
  }
  const data = await fetch(`${API}/suspects/search/${query}`)
    .then(r => r.json());
  document.getElementById('suspect-table').innerHTML = 
    renderSuspectTable(data);
}

function editSuspect(id, name, addr, contact, charges, cid) {
  document.getElementById('edit-suspect-box').style.display = 'block';
  document.getElementById('es_id').value = id;
  document.getElementById('es_name').value = name;
  document.getElementById('es_addr').value = addr;
  document.getElementById('es_contact').value = contact;
  document.getElementById('es_charges').value = charges;
  document.getElementById('es_cid').value = cid;
}

function cancelEditSuspect() {
  document.getElementById('edit-suspect-box').style.display = 'none';
}

async function updateSuspect() {
  const id = document.getElementById('es_id').value;
  const body = {
    Name: document.getElementById('es_name').value,
    Address: document.getElementById('es_addr').value,
    Contact: document.getElementById('es_contact').value,
    Charges: document.getElementById('es_charges').value,
    Case_ID: document.getElementById('es_cid').value
  };
  await fetch(`${API}/suspects/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  loadSuspects(document.getElementById('content'));
}

async function addSuspect() {
  const body = {
    Suspect_ID: document.getElementById('s_id').value,
    Name: document.getElementById('s_name').value,
    Address: document.getElementById('s_addr').value,
    Contact: document.getElementById('s_contact').value,
    Charges: document.getElementById('s_charges').value,
    Case_ID: document.getElementById('s_cid').value
  };
  await fetch(`${API}/suspects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  loadSuspects(document.getElementById('content'));
}

// ============ REPORTS ============
async function loadReports(el) {
  const data = await fetch(`${API}/officer-cases`).then(r => r.json());
  el.innerHTML = `
    <p class="section-title">📊 Officer–Case Report (JOIN Query)</p>
    <table>
      <tr><th>Officer Name</th><th>Case Description</th><th>FIR Number</th></tr>
      ${data.map(r => `
        <tr>
          <td>${r.OfficerName}</td>
          <td>${r.Description}</td>
          <td>${r.FIR_No}</td>
        </tr>`).join('')}
    </table>`;
}

showSection('officers');