const track = document.getElementById("testimonialsTrack");

document.getElementById("testiNext").addEventListener("click", () => {
    track.scrollBy({
        left: track.clientWidth,
        behavior: "smooth"
    });
});

document.getElementById("testiPrev").addEventListener("click", () => {
    track.scrollBy({
        left: -track.clientWidth,
        behavior: "smooth"
    });
});
// the count in home page 
const statNums = document.querySelectorAll('.stat-num');
let statsAnimated = false;

const statsObserver = new IntersectionObserver(entries => {
if (entries[0].isIntersecting && !statsAnimated) {
statsAnimated = true;
statNums.forEach(el => {
const raw = el.textContent;
const num = parseInt(raw);
if (isNaN(num)) return;
const suffix = raw.replace(num.toString(), '');
let start = 0;
const step = Math.ceil(num / 40);
const timer = setInterval(() => {
start = Math.min(start + step, num);
el.textContent = start + suffix;
if (start >= num) clearInterval(timer);
}, 35);
});
}
}, { threshold: 0.5 });

const heroStats = document.querySelector('.stats');
if (heroStats) statsObserver.observe(heroStats);