const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector("#primary-navigation");
if(toggle&&nav){
  toggle.setAttribute("aria-label","Open navigation");
  const closeMenu=({restoreFocus=false}={})=>{
    document.body.classList.remove("mobile-nav-open");
    toggle.setAttribute("aria-expanded","false");
    toggle.setAttribute("aria-label","Open navigation");
    if(restoreFocus) toggle.focus();
  };
  toggle.addEventListener("click",()=>{
    const open=toggle.getAttribute("aria-expanded")!=="true";
    if(open){
      document.body.classList.add("mobile-nav-open");
      toggle.setAttribute("aria-expanded","true");
      toggle.setAttribute("aria-label","Close navigation");
      nav.querySelector("a")?.focus();
    }else{
      closeMenu({restoreFocus:true});
    }
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>closeMenu()));
  document.addEventListener("click",event=>{
    if(document.body.classList.contains("mobile-nav-open")&&
       !nav.contains(event.target)&&!toggle.contains(event.target)){
      closeMenu();
    }
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&document.body.classList.contains("mobile-nav-open")){
      closeMenu({restoreFocus:true});
    }
  });
  const desktop=window.matchMedia("(min-width: 761px)");
  desktop.addEventListener?.("change",event=>{
    if(event.matches) closeMenu();
  });
}
document.querySelectorAll("[data-year]").forEach(node=>node.textContent=String(new Date().getFullYear()));

const currentPath=window.location.pathname.replace(/index\.html$/,"").replace(/\/$/,"")||"/";
document.querySelectorAll(".main-nav a,.footer-column a").forEach(link=>{
  const target=new URL(link.href,window.location.origin).pathname.replace(/index\.html$/,"").replace(/\/$/,"")||"/";
  if(target===currentPath) link.setAttribute("aria-current","page");
});
