//selected page
window.onload = function() {
  var currentUrl = window.location.pathname; 
  var links = document.querySelectorAll('nav li a');

  links.forEach(function(link) {
      var linkPath = new URL(link.href).pathname;
      if (currentUrl === linkPath) {
          link.classList.add('active');
      }
  });
};

//slide show activity page
let currentSlide = 0;
const slides = document.getElementsByClassName("activity-slide");

if (slides.length > 0) {
function showSlide(x) {
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  currentSlide = (x + slides.length) % slides.length;
  slides[currentSlide].style.display = "block";
}
function changeSlide(n) {
  showSlide(currentSlide + n);
}

showSlide(currentSlide);
}


//sign up form
function openSignupForm() {
document.getElementById("signUpModal").style.display = "block";
}

function closeSignupForm() {
document.getElementById("signUpModal").style.display ="none";
}

document.querySelector(".close").addEventListener("click", closeSignupForm);


window.onclick = function(event) {
if (event.target === document.getElementById("signUpModal")) {
    closeSignupForm();
}
};





/*slideshow of acadmic page*/
function startAcademicSlideshow() {
let academicSlideIndex = 0;
const academicSlides = document.getElementsByClassName("mySlides");

function showAcademicSlides() {
    for (let i = 0; i < academicSlides.length; i++) {
        academicSlides[i].style.display = "none";
    }
    academicSlideIndex++;
    if (academicSlideIndex > academicSlides.length) {
        academicSlideIndex = 1;
    }
    if (academicSlides.length > 0) {
        academicSlides[academicSlideIndex - 1].style.display = "block";
    }
    setTimeout(showAcademicSlides, 3000);
}

showAcademicSlides();
}

startAcademicSlideshow();
/*end of academic page */

//trasportation page
function openForm() {
document.getElementById("popupForm").style.display = "block";
}

function closeForm() {
document.getElementById("popupForm").style.display = "none";
}
