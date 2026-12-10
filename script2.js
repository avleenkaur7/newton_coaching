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