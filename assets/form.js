
(function(){
  const today = new Date();
  document.getElementById('year').textContent = today.getFullYear();

  const table = document.getElementById('collTable');
  const addRowBtn = document.getElementById('addRowBtn');
  const form = document.getElementById('kpiForm');
  const toast = document.getElementById('toast');

  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(()=> toast.classList.remove('show'), 3200);
  }

  // Helpers
  function createEl(tag, attrs={}, children=[]){
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k,v])=> el.setAttribute(k,v));
    (Array.isArray(children) ? children : [children]).forEach(c=>{
      if(typeof c === 'string') el.appendChild(document.createTextNode(c));
      else if(c) el.appendChild(c);
    });
    return el;
  }

  function collaboratorOptions(){
    const names = Object.keys(COLLAB_TO_ROLE).filter(n=> n);
    return names.map(n => `<option value="${n}">${n}</option>`).join('');
  }

  function addRow(data={collab:'', role:'', qtd:''}){
    const row = createEl('div', {class:'t-row'});

    const sel = createEl('select', {name:'collab'});
    sel.innerHTML = `<option value=\"\">Selecione</option>${collaboratorOptions()}`;
    sel.value = data.collab || '';

    const roleInput = createEl('input', {name:'role', placeholder:'Função', readonly:'true'});
    roleInput.value = data.role || '';

    const qtdInput = createEl('input', {name:'qtd', type:'number', min:'0', step:'1', placeholder:'Refeições'});
    qtdInput.value = data.qtd || '';

    const delBtn = createEl('button', {type:'button', class:'icon-btn', title:'Remover'}, '×');
    delBtn.addEventListener('click', ()=> row.remove());

    sel.addEventListener('change', ()=>{
      roleInput.value = COLLAB_TO_ROLE[sel.value] || '';
    });

    row.appendChild(createEl('div', {}, sel));
    row.appendChild(createEl('div', {}, roleInput));
    row.appendChild(createEl('div', {}, qtdInput));
    row.appendChild(createEl('div', {}, delBtn));

    table.appendChild(row);
  }

  // Start with one row
  addRow();
  addRowBtn.addEventListener('click', ()=> addRow());

  function buildMessage(payload){
    // Cria texto amigável para WhatsApp
    const lines = [];
    lines.push(`KPI Alimentação`);
    lines.push(`Obra: ${payload.obra}`);
    lines.push(`Data: ${payload.data}`);
    lines.push(`Total de Refeições: ${payload.total}`);
    lines.push(`Colaboradores:`);
    payload.colaboradores.forEach(c => {
      lines.push(`- ${c.collab} (${c.role}) – ${c.qtd}`);
    });
    return lines.join('\\n');
  }

  function getPayload(){
    const obra = document.getElementById('obra').value.trim();
    const data = document.getElementById('data').value;
    const total = document.getElementById('total').value;

    const rows = Array.from(table.querySelectorAll('.t-row'));
    const colaboradores = rows.map(r => ({
      collab: r.querySelector('select[name=\"collab\"]').value,
      role:   r.querySelector('input[name=\"role\"]').value,
      qtd:    r.querySelector('input[name=\"qtd\"]').value
    })).filter(x => x.collab);

    return { obra, data, total, colaboradores };
  }

  function openWhatsApp(payload){
    const phone = SETTINGS.WHATSAPP_PHONE || '';
    const text  = encodeURIComponent(buildMessage(payload));
    const url = phone
      ? `https://wa.me/${phone}?text=${text}`
      : `https://wa.me/?text=${text}`;
    window.open(url, '_blank');
  }

  async function sendToGoogle(payload){
    // Envia para Sheet
    if(SETTINGS.GAS_SHEET_URL && SETTINGS.GAS_SHEET_URL.startsWith('http')){
      try{
        const res = await fetch(SETTINGS.GAS_SHEET_URL, {
          method:'POST',
          headers:{ 'Content-Type':'application/json' },
          body: JSON.stringify(payload)
        });
        if(!res.ok) throw new Error('Erro no Apps Script (Sheet)');
      }catch(err){
        console.error(err);
        showToast('Falha ao enviar para Google Sheets.');
      }
    }
    // Envia para Docs (opcional)
    if(SETTINGS.GAS_DOCS_URL && SETTINGS.GAS_DOCS_URL.startsWith('http')){
      try{
        const res = await fetch(SETTINGS.GAS_DOCS_URL, {
          method:'POST',
          headers:{ 'Content-Type':'application/json' },
          body: JSON.stringify(payload)
        });
        if(!res.ok) throw new Error('Erro no Apps Script (Docs)');
      }catch(err){
        console.error(err);
        showToast('Falha ao enviar para Google Docs.');
      }
    }
  }

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const payload = getPayload();

    if(!payload.obra || !payload.data || !payload.total){
      showToast('Preencha obra, data e total de refeições.');
      return;
    }
    if(payload.colaboradores.length === 0){
      showToast('Adicione pelo menos 1 colaborador.');
      return;
    }

    // WhatsApp
    openWhatsApp(payload);
    // Google
    await sendToGoogle(payload);
    showToast('Enviado! (WhatsApp aberto e Google notificado)');
    form.reset();
    // Mantém uma linha após reset
    table.querySelectorAll('.t-row').forEach(r => r.remove());
    addRow();
  });

  document.getElementById('previewBtn').addEventListener('click', ()=>{
    const payload = getPayload();
    const msg = buildMessage(payload) || '(preencha os campos para visualizar)';
    alert(msg);
  });
})();
