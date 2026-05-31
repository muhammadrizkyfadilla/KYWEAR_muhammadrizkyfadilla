document.querySelectorAll(".product-card button")
.forEach(button => {

button.addEventListener("click", () => {

alert("Produk berhasil ditambahkan ke keranjang!");

});

});

document.querySelector(".newsletter button")
.addEventListener("click", () => {

let email =
document.querySelector(".newsletter input").value;

if(email === ""){
alert("Masukkan email terlebih dahulu");
}
else{
alert("Berhasil berlangganan!");
}

});

const slides =
document.querySelectorAll(".hero-slide");

let current = 0;

setInterval(() => {

    slides[current].classList.remove("active");

    current++;

    if(current >= slides.length){
        current = 0;
    }

    slides[current].classList.add("active");

}, 3000);