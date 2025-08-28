const humburger=document.getElementById("humburger")
const list=document.getElementById("navlist");
humburger.addEventListener("click",()=>{
    alert("open menu-bar");
    list.classList.toggle("navlist-active");
})