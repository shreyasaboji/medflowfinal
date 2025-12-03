/* ===========================================================
   FLOWCARE APP.JS – TOKEN MANAGEMENT + ANALYTICS + DOCTORS
=========================================================== */

/* -----------------------------
   TRANSLATIONS
----------------------------- */
const translations = {
  en: {
    // General
    language: "Language",
    reset: "Reset",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    clear: "Clear",
    confirm_delete: "Are you sure you want to delete?",

    // Home Page
    Staff: "Staff / Admin",
    patient: "Patient",
    "admin dashboard": "Admin Dashboard",
    "manage departments": "Manage Departments",
    "manage doctors": "Manage Doctors",
    analytics: "Analytics",
    "token status": "Token Status",
    "display board": "Display Board",

    // Departments Page
    manage_departments: "Manage Departments",
    enter_name: "Enter Department Name",
    add_department: "Add Department",
    no_departments_yet: "No departments yet",
    dept_avg_time: "Average Time (min)",

    // Doctors Page
    manage_doctors: "Manage Doctors",
    enter_doctor_name: "Enter Doctor Name",
    enter_room_number: "Room Number",
    add_doctor: "Add Doctor",
    no_doctors_yet: "No doctors yet",
    select_department_placeholder: "-- Select Department --",

    // Tokens Page
    choose_department: "Choose Department",
    get_token: "Get Token",
    token_status: "Token Status",
    now_serving: "Now Serving",
    patient_tokens: "Department-wise Tokens",
    enter_valid_number: "Enter valid number",
    call_next: "Call Next",
    set_now_serving: "Set Now Serving",

    // Analytics Page
    total_departments: "Total Departments",
    total_doctors: "Total Doctors",
    total_tokens: "Total Tokens",

    // Messages
    token_announcement: "Token number {num}, please proceed to the counter",
    token_reset_confirm: "Are you sure you want to reset?"
  },

  kn: {
    // General
    language: "ಭಾಷೆ",
    reset: "ಮರುಹೊಂದಿಸಿ",
    save: "ಸೇವ್ ಮಾಡಿ",
    cancel: "ರದ್ದು ಮಾಡಿ",
    delete: "ಅಳಿಸಿ",
    edit: "ಸಂಪಾದಿಸಿ",
    clear: "ಸ್ಪಷ್ಟ",
    confirm_delete: "ನೀವು ಅಳಿಸಲು ಖಚಿತವಾಗಿದ್ದೀರಾ?",

    // Home Page
    Staff: "ಸಿಬ್ಬಂದಿ / ಆಡಳಿತ",
    patient: "ರೋಗಿ",
    "admin dashboard": "ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    "manage departments": "ವಿಭಾಗಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
    "manage doctors": "ಡಾಕ್ಟರ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
    analytics: "ವಿಶ್ಲೇಷಣೆ",
    "token status": "ಟೋಕನ್ ಸ್ಥಿತಿ",
    "display board": "ಪ್ರದರ್ಶನ ಮಂಡಳಿ",

    // Departments Page
    manage_departments: "ವಿಭಾಗಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
    enter_name: "ವಿಭಾಗದ ಹೆಸರು ನಮೂದಿಸಿ",
    add_department: "ವಿಭಾಗ ಸೇರಿಸಿ",
    no_departments_yet: "ಇವರೆಗೆ ವಿಭಾಗಗಳು ಇಲ್ಲ",
    dept_avg_time: "ಸರಾಸರಿ ಸಮಯ (ನಿಮಿಷ)",

    // Doctors Page
    manage_doctors: "ಡಾಕ್ಟರ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
    enter_doctor_name: "ಡಾಕ್ಟರ್ ಹೆಸರು ನಮೂದಿಸಿ",
    enter_room_number: "ಕೊಠಡಿ ಸಂಖ್ಯೆ",
    add_doctor: "ಡಾಕ್ಟರ್ ಸೇರಿಸಿ",
    no_doctors_yet: "ಇವರೆಗೆ ಡಾಕ್ಟರ್‌ಗಳು ಇಲ್ಲ",
    select_department_placeholder: "-- ವಿಭಾಗ ಆಯ್ಕೆಮಾಡಿ --",

    // Tokens Page
    choose_department: "ವಿಭಾಗ ಆಯ್ಕೆಮಾಡಿ",
    get_token: "ಟೋಕನ್ ಪಡೆಯಿರಿ",
    token_status: "ಟೋಕನ್ ಸ್ಥಿತಿ",
    now_serving: "ಪ್ರಸ್ತುತ ಸೇವೆ",
    patient_tokens: "ವಿಭಾಗದ ಪ್ರಕಾರ ಟೋಕನ್",
    enter_valid_number: "ಮಾನ್ಯ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
    call_next: "ಮುಂದಿನ ಕರೆ",
    set_now_serving: "ಪ್ರಸ್ತುತ ಸಂಖ್ಯೆಯನ್ನು ಹೊಂದಿಸಿ",

    // Analytics Page
    total_departments: "ಒಟ್ಟು ವಿಭಾಗಗಳು",
    total_doctors: "ಒಟ್ಟು ಡಾಕ್ಟರ್‌ಗಳು",
    total_tokens: "ಒಟ್ಟು ಟೋಕನ್‌ಗಳು",

    // Messages
    token_announcement: "ಟೋಕನ್ ಸಂಖ್ಯೆ {num} ದಯವಿಟ್ಟು ಕೌಂಟರ್ ಗೆ ಬನ್ನಿ",
    token_reset_confirm: "ನೀವು ಮರುಹೊಂದಿಸಲು ಖಚಿತವಾಗಿದ್ದೀರಾ?"
  }
};

/* -----------------------------
   LANGUAGE HANDLER
----------------------------- */
function getLang() {
  return localStorage.getItem("flowcare_lang") || "en";
}

function setLang(l) {
  localStorage.setItem("flowcare_lang", l);
  updateText();
  populateDeptSelect();
  renderDoctors();
  renderAnalytics();
}

function __(key) {
  const lang = getLang();
  return translations[lang][key] || key;
}

function updateText() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = __(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = __(el.getAttribute("data-i18n-placeholder"));
  });

  // Update department select placeholder
  const select = document.getElementById("pickDept") || document.getElementById("docDept");
  if (select) {
    const firstOpt = select.querySelector("option[value='']");
    if(firstOpt) firstOpt.textContent = __("select_department_placeholder");
  }
}

/* -----------------------------
   STORAGE HELPERS
----------------------------- */
function cryptoRandomId() {
  return Math.random().toString(36).substring(2,10);
}

function getDepartments() {
  return JSON.parse(localStorage.getItem("flowcare_departments") || "[]");
}

function getDoctors() {
  return JSON.parse(localStorage.getItem("flowcare_doctors") || "[]");
}

function getTokens() {
  return JSON.parse(localStorage.getItem("flowcare_tokens") || "[]");
}

function saveDoctors(list) {
  localStorage.setItem("flowcare_doctors", JSON.stringify(list));
}

function saveTokens(list) {
  localStorage.setItem("flowcare_tokens", JSON.stringify(list));
}

function getNowServing() {
  return Number(localStorage.getItem("flowcare_now_serving_v1") || 0);
}

function setNowServing(n) {
  localStorage.setItem("flowcare_now_serving_v1", n);
}

/* -----------------------------
   TOKEN MANAGEMENT
----------------------------- */
function getNextToken(deptId) {
  const tokens = getTokens();
  let max = 0;
  tokens.forEach(t => { if(t.deptId===deptId && t.number>max) max=t.number; });
  return max+1;
}

function issueToken(deptId) {
  if(!deptId) return alert(__("choose_department"));
  const tokens = getTokens();
  const nextNum = getNextToken(deptId);
  tokens.push({ number: nextNum, deptId: deptId, timestamp: Date.now() });
  saveTokens(tokens);
  setNowServing(nextNum);
  showToken(nextNum, deptId);
  announceToken(nextNum);
  renderAnalytics();
}

function showToken(number, deptId) {
  const tokenCard = document.getElementById("tokenCard");
  const tokenNum = document.getElementById("tokenNum");
  const tokenInfo = document.getElementById("tokenInfo");
  const dept = getDepartments().find(d => d.id===deptId);
  if(tokenNum) tokenNum.textContent = number;
  if(tokenInfo) tokenInfo.textContent = dept ? `Department: ${dept.name}` : "";
  if(tokenCard) tokenCard.style.display = "block";
}

function resetTokens() {
  if(!confirm(__("token_reset_confirm"))) return;
  setNowServing(0);
  saveTokens([]);
  const tokenCard = document.getElementById("tokenCard");
  if(tokenCard) tokenCard.style.display = "none";
  renderAnalytics();
}

function announceToken(num) {
  if(num <=0) return;
  const lang = getLang();
  const msg = lang==="kn"
    ? `ಟೋಕನ್ ಸಂಖ್ಯೆ ${num} ದಯವಿಟ್ಟು ಕೌಂಟರ್ ಗೆ ಬನ್ನಿ`
    : `Token number ${num}, please proceed to the counter`;
  const utter = new SpeechSynthesisUtterance(msg);
  utter.lang = lang==="kn" ? "kn-IN":"en-US";
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

/* -----------------------------
   DEPARTMENTS / DOCTORS
----------------------------- */
function populateDeptSelect() {
  const pickDept = document.getElementById("pickDept") || document.getElementById("docDept");
  if(!pickDept) return;
  const depts = getDepartments();
  pickDept.innerHTML = '<option value="">' + __("select_department_placeholder") + '</option>' +
    depts.map(d=>`<option value="${d.id}">${d.name}</option>`).join('');
}

// Doctor management
let editingDoctor = null;
function renderDoctors() {
  const docList = document.getElementById("docList");
  if(!docList) return;
  const docs = getDoctors();
  if(docs.length===0) {
    docList.innerHTML = '<div class="card">'+__("no_doctors_yet")+'</div>';
    return;
  }
  docList.innerHTML = docs.map(d => {
    const dept = getDepartments().find(dep=>dep.id===d.deptId);
    return `<div class="card" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
      <div>
        <div style="font-weight:700">${d.name} <small style="color:#666">(${d.room||'—'})</small></div>
        <div style="font-size:13px;color:#555">${dept ? dept.name : '—'}</div>
      </div>
      <div style="display:flex;gap:5px;">
        <button data-edit="${d.id}">${__("edit")}</button>
        <button data-del="${d.id}">${__("delete")}</button>
      </div>
    </div>`;
  }).join('');
}

/* -----------------------------
   ANALYTICS
----------------------------- */
function renderAnalytics() {
  const summaryEl = document.getElementById("summary");
  const barsEl = document.getElementById("bars");
  if(!summaryEl || !barsEl) return;

  const depts = getDepartments();
  const docs = getDoctors();
  const tokens = getTokens();

  // Summary counts
  summaryEl.innerHTML = `
    <strong>${__('total_departments')}:</strong> ${depts.length}<br>
    <strong>${__('total_doctors')}:</strong> ${docs.length}<br>
    <strong>${__('total_tokens')}:</strong> ${tokens.length}
  `;

  // Department-wise token bars
  barsEl.innerHTML = depts.map(d => {
    const count = tokens.filter(t=>t.deptId===d.id).length;
    const width = count*10; // scale for display
    return `
      <div style="margin-bottom:8px;">
        <strong>${d.name}</strong>
        <div style="background:${d.color||'#4CAF50'};height:20px;width:${width}px;"></div>
        <small>${count} tokens</small>
      </div>
    `;
  }).join('');
}

/* -----------------------------
   INIT
----------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  // Language selector
  const langSelect = document.getElementById("langSelect");
  if(langSelect){
    langSelect.value = getLang();
    langSelect.addEventListener("change",()=>setLang(langSelect.value));
  }
  updateText();
  populateDeptSelect();
  renderDoctors();
  renderAnalytics();

  // Token buttons
  const getTokenBtn = document.getElementById("getToken");
  if(getTokenBtn) {
    getTokenBtn.textContent = __("get_token");
    getTokenBtn.addEventListener("click", () => {
      const deptId = document.getElementById("pickDept").value;
      issueToken(deptId);
    });
  }

  const refreshBtn = document.getElementById("refreshNow");
  if(refreshBtn){
    refreshBtn.textContent = __("reset");
    refreshBtn.addEventListener("click", resetTokens);
  }

  // Doctor form
  const docForm = document.getElementById("docForm");
  const docName = document.getElementById("docName");
  const docRoom = document.getElementById("docRoom");
  const docDept = document.getElementById("docDept");
  const docList = document.getElementById("docList");
  const clearBtn = document.getElementById("clearDoc");

  if(docForm){
    docForm.addEventListener("submit", e=>{
      e.preventDefault();
      if(!docName.value.trim()) return alert(__('enter_doctor_name'));
      const list = getDoctors();
      if(editingDoctor){
        const updated = list.map(x=> x.id===editingDoctor ? {...x, name:docName.value, room:docRoom.value, deptId:docDept.value} : x);
        saveDoctors(updated); editingDoctor=null;
      } else {
        saveDoctors([{ id:cryptoRandomId(), name:docName.value, room:docRoom.value, deptId:docDept.value}, ...list]);
      }
      docForm.reset();
      populateDeptSelect();
      renderDoctors();
    });

    docList.addEventListener("click", e=>{
      if(e.target.dataset.edit){
        const id = e.target.dataset.edit;
        const d = getDoctors().find(x=>x.id===id);
        editingDoctor = id;
        docName.value = d.name;
        docRoom.value = d.room;
        docDept.value = d.deptId || '';
      }
      if(e.target.dataset.del){
        if(!confirm(__('delete')+'?')) return;
        saveDoctors(getDoctors().filter(x=>x.id!==e.target.dataset.del));
        renderDoctors();
      }
    });

    if(clearBtn) clearBtn.addEventListener("click", ()=>{
      editingDoctor = null;
      docForm.reset();
      populateDeptSelect();
    });
  }
});
