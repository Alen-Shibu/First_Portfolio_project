const menuIcon = document.querySelector("#menu-icon");
const nav = document.querySelector(".header .navigation")

menuIcon.onclick = () =>{
    nav.classList.toggle("active");
    menuIcon.classList.toggle("bx-x")
}