(function(){
  const BODY = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const sidebarThemeToggle = document.getElementById('sidebarThemeToggle');
  const fieldSelect = document.getElementById('fieldSelect');
  const depthSelect = document.getElementById('depthSelect');

  const phArc = document.getElementById('phArc');
  const ocArc = document.getElementById('ocArc');
  const ecArc = document.getElementById('ecArc');
  const phValue = document.getElementById('phValue');
  const ocValue = document.getElementById('ocValue');
  const ecValue = document.getElementById('ecValue');

  const nutrientsWrap = document.getElementById('nutrients');
  const recsWrap = document.getElementById('recs');
  const textureDot = document.getElementById('textureDot');
  const microWrap = document.getElementById('micro');
  const downloadCsv = document.getElementById('downloadCsv');

  const fields = [
    { id:'North Field', texture:{x:52,y:42}, soil:
      { 'pH':6.8, 'OC':0.9, 'EC':0.8, N:290, P:26, K:210, S:14, Zn:1.2, Fe:3.8, Mn:2.1, Cu:0.8 }
    },
    { id:'East Plot', texture:{x:62,y:36}, soil:
      { 'pH':7.4, 'OC':0.6, 'EC':0.4, N:220, P:18, K:170, S:10, Zn:0.8, Fe:3.2, Mn:1.6, Cu:0.6 }
    },
    { id:'River Block', texture:{x:44,y:54}, soil:
      { 'pH':6.2, 'OC':1.1, 'EC':0.9, N:320, P:32, K:240, S:16, Zn:1.4, Fe:4.2, Mn:2.3, Cu:0.9 }
    }
  ];

  function initFields(){
    fieldSelect.innerHTML = '';
    fields.forEach(f=>{ const opt=document.createElement('option'); opt.value=f.id; opt.textContent=f.id; fieldSelect.appendChild(opt); });
    fieldSelect.value = fields[0].id;
  }

  function levelColor(val, good, mid){
    if (val >= good) return 'good';
    if (val >= mid) return 'medium';
    return 'low';
  }

  function renderGauges(soil){
    const ph = soil['pH'];
    const oc = soil['OC'];
    const ec = soil['EC'];
    phValue.textContent = ph.toFixed(1);
    ocValue.textContent = oc.toFixed(1) + '%';
    ecValue.textContent = ec.toFixed(1) + ' dS/m';
    phArc.parentElement.style.setProperty('--needle', (90 + (ph/14)*180) + 'deg');
    ocArc.parentElement.style.setProperty('--needle', (90 + Math.min(1.5,oc)/1.5*180) + 'deg');
    ecArc.parentElement.style.setProperty('--needle', (90 + Math.min(2,ec)/2*180) + 'deg');
  }

  function renderNutrients(soil){
    const macros = [
      { key:'N', name:'Nitrogen (N)', max:400 },
      { key:'P', name:'Phosphorus (P)', max:50 },
      { key:'K', name:'Potassium (K)', max:300 },
      { key:'S', name:'Sulphur (S)', max:30 }
    ];
    nutrientsWrap.innerHTML = '';
    macros.forEach(m => {
      const val = soil[m.key];
      const pct = Math.min(100, Math.round(val/m.max*100));
      const div = document.createElement('div');
      div.className = 'nutrient';
      div.innerHTML = `<div class="name">${m.name}</div><div class="progress"><span style="width:${pct}%"></span></div>`;
      nutrientsWrap.appendChild(div);
    });
  }

  function renderRecs(soil){
    const items = [];
    if (soil['pH']>7.5) items.push({title:'pH High', desc:'Consider gypsum application and organic matter to buffer pH.'});
    if (soil['pH']<6.0) items.push({title:'pH Low', desc:'Apply agricultural lime to raise soil pH to neutral range.'});
    if (soil['OC']<0.8) items.push({title:'Low Organic Carbon', desc:'Incorporate FYM/compost and adopt residue retention.'});
    if (soil['N']<250) items.push({title:'Low Nitrogen', desc:'Apply urea based on crop demand; split applications.'});
    if (soil['P']<20) items.push({title:'Low Phosphorus', desc:'Apply SSP/DAP as basal; band placement recommended.'});
    if (soil['K']<180) items.push({title:'Low Potassium', desc:'Apply MOP; prefer split to reduce leaching.'});
    recsWrap.innerHTML = '';
    (items.length?items:[{title:'Balanced', desc:'Soil nutrients within optimal range. Maintain with organics.'}]).forEach(it=>{
      const li = document.createElement('li');
      li.className = 'rec';
      li.innerHTML = `<div class="title">${it.title}</div><div class="desc">${it.desc}</div>`;
      recsWrap.appendChild(li);
    });
  }

  function renderTexture(tex){
    textureDot.style.setProperty('--x', tex.x + '%');
    textureDot.style.setProperty('--y', tex.y + '%');
  }

  function renderMicro(soil){
    const micronutrients = [
      { key:'Zn', name:'Zinc (Zn)', good:1.2, mid:0.8 },
      { key:'Fe', name:'Iron (Fe)', good:4.0, mid:3.0 },
      { key:'Mn', name:'Manganese (Mn)', good:2.0, mid:1.5 },
      { key:'Cu', name:'Copper (Cu)', good:0.8, mid:0.6 }
    ];
    microWrap.innerHTML = '';
    micronutrients.forEach(m=>{
      const val = soil[m.key];
      const level = levelColor(val, m.good, m.mid);
      const li = document.createElement('li');
      li.className = 'micro-item';
      li.innerHTML = `<div class="title">${m.name}</div><div class="desc">${val.toFixed(1)} mg/kg • <span class="${level}">${level}</span></div>`;
      microWrap.appendChild(li);
    });
  }

  function exportCSV(soil){
    const rows = [['Param','Value','Units'],
      ['pH', soil['pH'], ''],
      ['OC', soil['OC'], '%'],
      ['EC', soil['EC'], 'dS/m'],
      ['N', soil['N'], 'kg/ha'],
      ['P', soil['P'], 'kg/ha'],
      ['K', soil['K'], 'kg/ha'],
      ['S', soil['S'], 'kg/ha'],
      ['Zn', soil['Zn'], 'mg/kg'],
      ['Fe', soil['Fe'], 'mg/kg'],
      ['Mn', soil['Mn'], 'mg/kg'],
      ['Cu', soil['Cu'], 'mg/kg']
    ];
    const csv = rows.map(r=>r.join(',')).join('\n');
    const blob = new Blob([csv], {type:'text/csv'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'soil-health.csv';
    document.body.appendChild(a); a.click(); a.remove();
  }

  function apply(){
    const field = fields.find(f=>f.id===fieldSelect.value) || fields[0];
    renderGauges(field.soil);
    renderNutrients(field.soil);
    renderRecs(field.soil);
    renderTexture(field.texture);
    renderMicro(field.soil);
  }

  // Theme toggle function
  function toggleTheme() {
    BODY.classList.toggle('light');
    const updateIcon = (element) => {
      if (element) {
        const i = element.querySelector('i');
        if (i) {
          i.classList.toggle('fa-moon');
          i.classList.toggle('fa-sun');
        }
      }
    };
    updateIcon(themeToggle);
    updateIcon(sidebarThemeToggle);
  }

  // events
  if (themeToggle) { themeToggle.addEventListener('click', toggleTheme); }
  if (sidebarThemeToggle) { sidebarThemeToggle.addEventListener('click', toggleTheme); }
  fieldSelect.addEventListener('change', apply);
  depthSelect.addEventListener('change', apply);
  const downloadCsvBtn = document.getElementById('downloadCsv');
  if (downloadCsvBtn){ downloadCsvBtn.addEventListener('click', ()=>{ const field = fields.find(f=>f.id===fieldSelect.value)||fields[0]; exportCSV(field.soil); }); }

  // init
  (function init(){
    fieldSelect.innerHTML = '';
    fields.forEach(f=>{ const opt=document.createElement('option'); opt.value=f.id; opt.textContent=f.id; fieldSelect.appendChild(opt); });
    fieldSelect.value = fields[0].id;
    apply();
  })();
})();