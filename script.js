let toggle = document.querySelector(".toggle-btn");

toggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});
const text = "Frontend Developer | AIML Student";
let i = 0;

function typing() {
    if (i < text.length) {
        document.querySelector(".typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 80);
    }
}

typing();
window.addEventListener("scroll", function () {
    let sections = document.querySelectorAll("section");

    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 500;

        if (top > offset) {
            sec.classList.add("show");
        }
    });
});