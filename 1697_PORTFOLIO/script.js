const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active')};



    // Smooth scrolling for all links
//document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  //anchor.addEventListener("click", function(e) {
    //e.preventDefault();
   // document.querySelector(this.getAttribute("href")).scrollIntoView({
    //  behavior: "smooth"
  //  });
//  });
//});

    