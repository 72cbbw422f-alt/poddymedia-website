const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector("#primary-navigation");
if(toggle&&nav){
  const closeMenu=()=>{
    document.body.classList.remove("mobile-nav-open");
    toggle.setAttribute("aria-expanded","false");
  };
  toggle.addEventListener("click",()=>{
    const open=document.body.classList.toggle("mobile-nav-open");
    toggle.setAttribute("aria-expanded",String(open));
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&document.body.classList.contains("mobile-nav-open")){
      closeMenu();
      toggle.focus();
    }
  });
}
document.querySelectorAll("[data-year]").forEach(node=>node.textContent=String(new Date().getFullYear()));
