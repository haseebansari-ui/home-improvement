"use strict"


// Mobile menue

const menuBarOpen = document.querySelector(".home-nav-link");
const menuToggle = document.querySelector(".menue-bar-bx");
const closeHomeIcone = document.querySelector(".hm-menue-bar-bx");


if(menuToggle){
    menuToggle.addEventListener("click", ()=>{

        menuBarOpen.classList.add("active");
    })   
} 
if(closeHomeIcone){
    closeHomeIcone.addEventListener("click", ()=>{

        menuBarOpen.classList.remove("active");
    })
}



// Inner menu

const innerMenuToggle = document.querySelector(".inner-menue");
const innerMenuBarOpen = document.querySelector(".home-nav-link ul .drop-down-bx .drop-down-menue");


if(innerMenuToggle){
    innerMenuToggle.addEventListener("click", () => {
    innerMenuBarOpen.classList.toggle("active");
});
}



// FAQ

const accordian = document.querySelectorAll('.contentBx');

for (let i = 0; i < accordian.length; i++) {
	accordian[i].addEventListener('click', function () {
		this.classList.toggle('active');
	});
}

// ===============
// 	Scroll Header
// ===============

const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    header.classList.add("h-scroll");
  } else {
    header.classList.remove("h-scroll");
  }
});


// FORM SUBMIT

(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const quoteForm = document.getElementById("quoteForm");
    if (!quoteForm) return;

    const successMessage = document.getElementById("successMessage");
    const consentCheckbox = document.getElementById("quoteConsent");
    const consentError = document.getElementById("quoteConsentError");

    if (consentCheckbox && consentError) {
      consentCheckbox.addEventListener("change", () => {
        if (consentCheckbox.checked) {
          consentError.textContent = "";
        }
      });
    }

    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();

      if (consentCheckbox && !consentCheckbox.checked) {
        if (consentError) {
          consentError.textContent = "Please check the quote contact consent box before submitting.";
        }
        if (successMessage) {
          successMessage.style.display = "none";
        }
        consentCheckbox.focus();
        return;
      }

      if (consentError) {
        consentError.textContent = "";
      }

      if (successMessage) {
        successMessage.style.display = "block";
      }

      quoteForm.reset();

      if (successMessage) {
        setTimeout(() => {
          successMessage.style.display = "none";
        }, 4000);
      }
    });
  });
})();