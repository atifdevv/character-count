const text = document.getElementById("text");
const count = document.getElementById("count");
const remain = document.getElementById("remain");

const maxLength = 200;

text.addEventListener("input", updateCounter);

function updateCounter(){
    const textLength = text.value.length;

    count.innerText = textLength;
    remain.innerText = maxLength - textLength;
}
