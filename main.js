document.getElementById("btn").addEventListener("click", function (){
    const paras = document.querySelectorAll("p");
    paras.forEach(p => p.classList.toggle('black'));
})