(function(){
    const hourlyForecast = document.getElementById('hourlyForecast');
    const precipBars = document.getElementById('precipBars');
    const themeToggle = document.getElementById('themeToggle');

    // Mock data for demo; replace with real API mapping from Figma specs
    const hours = Array.from({length: 12}, (_,i)=>({ 
        t: new Date(Date.now()+i*3600e3).toLocaleTimeString([], {hour:'2-digit'}),
        temp: Math.round(22 + Math.sin(i/2)*6),
        icon: i%3===0? 'fa-sun' : i%3===1? 'fa-cloud-sun' : 'fa-cloud',
        precip: Math.max(0, Math.round((Math.sin(i/1.5)+1)*30))
    }));

    if (hourlyForecast) {
        hours.forEach(h => {
            const el = document.createElement('div');
            el.className = 'hour';
            el.innerHTML = `<div class="t">${h.t}</div><i class="fa-solid ${h.icon}"></i><div class="c">${h.temp}°C</div>`;
            hourlyForecast.appendChild(el);
        });
    }

    if (precipBars) {
        hours.forEach(h => {
            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.height = Math.max(8, Math.min(100, h.precip)) + '%';
            bar.title = h.precip + '%';
            precipBars.appendChild(bar);
        });
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('theme-light');
            themeToggle.querySelector('i').classList.toggle('fa-moon');
            themeToggle.querySelector('i').classList.toggle('fa-sun');
        });
    }
})();