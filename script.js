const elButton = document.querySelector(".header__btn");
elButton.addEventListener("click",()=>{
document.body.classList.toggle("dark"); });

let elBtn = document.querySelector(".header__meny")
let elList = document.querySelector(".header__list-mb")
elBtn.addEventListener('click', ()=>{
    elList.classList.toggle("bos")
    
})