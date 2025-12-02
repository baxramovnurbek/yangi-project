const canvas = document.getElementById("canvas");
const addRect = document.getElementById("addRect");

addRect.addEventListener("click", () => {
    let rect = document.createElement("div");
    rect.classList.add("rect");

    // random joylash
    rect.style.left = Math.random() * 400 + "px";
    rect.style.top = Math.random() * 300 + "px";

    // drag funksiyasi
    rect.onmousedown = function (event) {
        let shiftX = event.clientX - rect.getBoundingClientRect().left;
        let shiftY = event.clientY - rect.getBoundingClientRect().top;

        function moveAt(e) {
            rect.style.left = e.clientX - shiftX + "px";
            rect.style.top = e.clientY - shiftY + "px";
        }

        document.onmousemove = moveAt;

        rect.onmouseup = () => {
            document.onmousemove = null;
            rect.onmouseup = null;
        };
    };

    canvas.appendChild(rect);
});