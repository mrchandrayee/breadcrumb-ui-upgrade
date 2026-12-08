(() => {
  const basicFeedback=document.getElementById("basicFeedback");
  const premiumFeedback=document.getElementById("premiumFeedback");
  function activate(nav,feedback){
    const links=[...nav.querySelectorAll("[data-crumb]")];
    links.forEach(link=>link.addEventListener("click",event=>{
      event.preventDefault();
      const name=link.dataset.crumb;
      links.forEach(item=>{
        item.removeAttribute("aria-current");
        if(item.classList.contains("premium-crumb"))item.classList.remove("active");
      });
      link.setAttribute("aria-current","page");
      if(link.classList.contains("premium-crumb"))link.classList.add("active");
      feedback.textContent=`Current location: ${name}`;
    }));
  }
  activate(document.querySelector(".basic-breadcrumb"),basicFeedback);
  activate(document.querySelector(".premium-breadcrumb"),premiumFeedback);
})();
