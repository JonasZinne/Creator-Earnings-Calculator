const platformRadios = document.querySelectorAll('input[name="platform"]');
const viewsSlider = document.getElementById('views');
const videosSlider = document.getElementById('videos');
const viewsVal = document.getElementById('views-val');
const videosVal = document.getElementById('videos-val');
const earningsEl = document.getElementById('total-earnings');

// RPM (Revenue Per Mille - Einnahmen pro 1000 Views)
const rates = {
    tiktok: 1.2,
    instagram: 2.8,
    youtube: 4.5
};

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace('.0', '') + ' Mio.';
    }
    return num.toLocaleString('de-DE');
}

function calculate() {
    const platform = document.querySelector('input[name="platform"]:checked').value;
    const views = parseInt(viewsSlider.value);
    const videos = parseInt(videosSlider.value);

    viewsVal.textContent = formatNumber(views);
    videosVal.textContent = videos;

    const rpm = rates[platform];
    let monthlyViews = views * videos;

    // Kleiner Bonus für große Creator
    let bonusMultiplier = 1;
    if (views > 100000) bonusMultiplier = 1.1;
    if (views > 500000) bonusMultiplier = 1.3;
    if (views >= 2000000) bonusMultiplier = 1.5;

    let monthlyEarnings = (monthlyViews / 1000) * rpm * bonusMultiplier;

    const currentVal = parseInt(earningsEl.getAttribute('data-val') || 0);
    animateValue(earningsEl, currentVal, monthlyEarnings, 400);

    earningsEl.style.transform = 'scale(1.1)';
    setTimeout(() => {
        earningsEl.style.transform = 'scale(1)';
    }, 150);
}

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const endInt = Math.floor(end);

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);

        const easeProgress = 1 - Math.pow(1 - progress, 4);

        const currentVal = Math.floor(easeProgress * (endInt - start) + start);
        obj.innerHTML = currentVal.toLocaleString('de-DE') + ' &euro;';

        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = endInt.toLocaleString('de-DE') + ' &euro;';
            obj.setAttribute('data-val', endInt);
        }
    };

    window.requestAnimationFrame(step);
}

platformRadios.forEach(radio => radio.addEventListener('change', calculate));
viewsSlider.addEventListener('input', calculate);
videosSlider.addEventListener('input', calculate);
calculate();
