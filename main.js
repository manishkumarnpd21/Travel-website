//scrolling
window.addEventListener('scroll',function(){
    const nav=document.getElementById('mainNavbar');
    if(window.scrollY >30){
        nav.classList.add("scrolled");
    }
    else{
        nav.classList.remove('scrolled')
    }
});
  document.addEventListener("DOMContentLoaded", function () {
    const bars = document.querySelectorAll(".progress-bar");
    bars.forEach(bar => {
      const width = bar.getAttribute("data-width");
      setTimeout(() => {
        bar.style.width = width + "%";
      }, 500); // delay for smooth effect
    });
  });


  const images = ["plan1.png", "plan2.jpeg", "map2.jpeg", "resto1.png"];
  let index = 0;

  // Change image every 3 seconds
  setInterval(() => {
    index = (index + 1) % images.length;
    document.getElementById("planImage").src = images[index];
  }, 3000);


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});