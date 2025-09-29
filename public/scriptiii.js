(function(){
  const BODY = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const sidebarThemeToggle = document.getElementById('sidebarThemeToggle');
  const cropSelect = document.getElementById('cropSelect');
  const regionSelect = document.getElementById('regionSelect');
  const seasonSelect = document.getElementById('seasonSelect');

  const calendar = document.getElementById('calendar');
  const advisories = document.getElementById('advisories');
  const alerts = document.getElementById('alerts');
  const fertSchedule = document.getElementById('fertSchedule');
  const irrigationPlan = document.getElementById('irrigationPlan');

  const kpiVariety = document.getElementById('kpiVariety');
  const kpiSowing = document.getElementById('kpiSowing');
  const kpiWater = document.getElementById('kpiWater');
  const kpiFert = document.getElementById('kpiFert');
  const downloadCsv = document.getElementById('downloadCsv');

  const crops = [
    { id:'Wheat', varieties:['HD 2967','HI 1544','PBW 343'], sow:['Nov','Dec'], grow:['Jan','Feb'], flower:['Mar'], harvest:['Apr'], water:'450-650 mm', fert:'NPK 120-60-40 kg/ha split' },
    { id:'Rice', varieties:['IR 64','MTU 1010','Swarna'], sow:['Jun','Jul'], grow:['Aug','Sep'], flower:['Oct'], harvest:['Nov'], water:'1200-1500 mm', fert:'NPK 100-50-50 kg/ha split' },
    { id:'Maize', varieties:['HQPM-1','Ganga 5','ProAgro 4212'], sow:['Jun','Jul'], grow:['Aug','Sep'], flower:['Oct'], harvest:['Nov'], water:'500-800 mm', fert:'NPK 100-60-40 kg/ha split' },
    { id:'Soybean', varieties:['JS 335','JS 95-60','MACS 450'], sow:['Jun'], grow:['Jul','Aug'], flower:['Sep'], harvest:['Oct'], water:'300-500 mm', fert:'NPK 20-60-40 kg/ha basal' }
  ];

  const monthOrder = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  function initCropOptions(){
    cropSelect.innerHTML = '';
    crops.forEach(c=>{
      const opt = document.createElement('option');
      opt.value = c.id; opt.textContent = c.id; cropSelect.appendChild(opt);
    });
    cropSelect.value = crops[0].id;
  }

  function segStyle(startMonth, endMonth){
    const startIdx = monthOrder.indexOf(startMonth);
    const endIdx = monthOrder.indexOf(endMonth);
    const left = (startIdx/12)*100;
    const width = ((endIdx-startIdx+1)/12)*100;
    return `left:${left}%;width:${width}%;`;
  }

  function renderCalendar(crop){
    calendar.innerHTML = '';
    monthOrder.forEach(m=>{
      const col = document.createElement('div');
      col.className = 'month';
      col.innerHTML = `<div class="name">${m}</div><div class="band"></div>`;
      calendar.appendChild(col);
    });
    const band = calendar.querySelectorAll('.band');
    function addSeg(type, months){
      if (!months || months.length===0) return;
      const start = months[0];
      const end = months[months.length-1];
      const seg = document.createElement('div');
      seg.className = `seg ${type}`;
      seg.setAttribute('style', segStyle(start, end));
      // position on the first band's relative container
      calendar.querySelector('.band').appendChild(seg);
    }
    addSeg('sow', crop.sow);
    addSeg('grow', crop.grow);
    addSeg('flower', crop.flower);
    addSeg('harvest', crop.harvest);
  }

  function renderKPIs(crop){
    kpiVariety.textContent = crop.varieties[0];
    kpiSowing.textContent = crop.sow.join(' - ');
    kpiWater.textContent = crop.water;
    kpiFert.textContent = crop.fert;
  }

  function renderAdvisories(crop, region, season){
    const items = [
      { title:'Seed Treatment', desc:`Use recommended fungicide for ${crop.id} before sowing.` },
      { title:'Soil Prep', desc:'Deep plough and fine tilth, incorporate FYM 5-10 t/ha.' },
      { title:'Weed Control', desc:'Pre-emergence herbicide within 3 days of sowing.' },
      { title:'Nutrient Split', desc: crop.fert + ' as basal and top-dressings.' }
    ];
    advisories.innerHTML = '';
    items.forEach(it=>{
      const li = document.createElement('li');
      li.className = 'tip';
      li.innerHTML = `<div class="title">${it.title}</div><div class="desc">${it.desc}</div>`;
      advisories.appendChild(li);
    });
  }

  function renderAlerts(crop, region){
    const items = [
      { level:'warn', title:'Rust Risk', desc:`Favorable humidity for ${crop.id} rust. Scout weekly.` },
      { level:'danger', title:'Stem Borer', desc:'Pheromone trap counts high. Consider IPM measures.' }
    ];
    alerts.innerHTML = '';
    items.forEach(it=>{
      const li = document.createElement('li');
      li.className = `alert ${it.level}`;
      li.innerHTML = `<div class="title">${it.title}</div><div class="desc">${it.desc}</div>`;
      alerts.appendChild(li);
    });
  }

  function renderFertSchedule(crop){
    const items = [
      { title:'Basal', desc:'Apply 50% N + 100% P + 100% K at sowing.' },
      { title:'Top Dress 1', desc:'Apply 25% N at tillering/vegetative stage.' },
      { title:'Top Dress 2', desc:'Apply remaining 25% N at panicle initiation/flowering.' }
    ];
    fertSchedule.innerHTML='';
    items.forEach(it=>{
      const li = document.createElement('li');
      li.className = 'item';
      li.innerHTML = `<div class="title">${it.title}</div><div class="desc">${it.desc}</div>`;
      fertSchedule.appendChild(li);
    });
  }

  function renderIrrigationPlan(crop){
    const items = [
      { title:'Critical Stages', desc:'Ensure adequate moisture at sowing, flowering, grain filling.' },
      { title:'Scheduling', desc:'Irrigate based on soil moisture sensors or 60-70% field capacity.' },
      { title:'Method', desc:'Prefer furrow/drip to reduce evaporation losses.' }
    ];
    irrigationPlan.innerHTML='';
    items.forEach(it=>{
      const li = document.createElement('li');
      li.className = 'item';
      li.innerHTML = `<div class="title">${it.title}</div><div class="desc">${it.desc}</div>`;
      irrigationPlan.appendChild(li);
    });
  }

  function exportCSV(){
    const crop = crops.find(c=>c.id===cropSelect.value);
    const rows = [
      ['Crop', crop.id],
      ['Variety', crop.varieties.join(' / ')],
      ['Sowing', crop.sow.join(' - ')],
      ['Water', crop.water],
      ['Fertilizer', crop.fert]
    ];
    const csv = rows.map(r=>r.join(',')).join('\n');
    const blob = new Blob([csv], {type:'text/csv'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `advisory-${crop.id}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
  }

  function apply(){
    const crop = crops.find(c=>c.id===cropSelect.value);
    const region = regionSelect.value;
    const season = seasonSelect.value;
    renderKPIs(crop);
    renderCalendar(crop);
    renderAdvisories(crop, region, season);
    renderAlerts(crop, region);
    renderFertSchedule(crop);
    renderIrrigationPlan(crop);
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

  // Event bindings
  if (themeToggle) { themeToggle.addEventListener('click', toggleTheme); }
  if (sidebarThemeToggle) { sidebarThemeToggle.addEventListener('click', toggleTheme); }
  cropSelect.addEventListener('change', apply);
  regionSelect.addEventListener('change', apply);
  seasonSelect.addEventListener('change', apply);
  if (downloadCsv){ downloadCsv.addEventListener('click', exportCSV); }

  // Init
  initCropOptions();
  apply();
})();