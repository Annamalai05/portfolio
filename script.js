

(function () {
  const navbar = document.querySelector(".navbar");
  const navHeight = navbar ? navbar.offsetHeight : 0;

   const targetSelectors = {
    home: "top", 
    about: "#aboutmesection",
    skills: "#skillssection",
    works: "#workssection",
    contact: "#contactsection",
  };

 
  document.querySelectorAll(".navbar li").forEach((item) => {
    item.addEventListener("click", () => {
      const selector = targetSelectors[item.id];

      if (selector === "top") {
        
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const target = document.querySelector(selector);
      if (!target) return;

      const y =
        target.getBoundingClientRect().top + window.pageYOffset - navHeight;

      window.scrollTo({ top: y, behavior: "smooth" });
    });
  });

})();  

// name type style
const skills = [
    "Software Developer",
    "Problem Solver",
    "Analytical Thinking"
  ];

  const typingElement = document.getElementById("typing");
  let skillIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 120; 
  let deletingSpeed = 80;
  let delayBetweenSkills = 1200; 

 function typeEffect() {
  const currentSkill = skills[skillIndex];
  
  if (!isDeleting) {
    typingElement.textContent = currentSkill.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentSkill.length) {
      isDeleting = true;
      setTimeout(typeEffect, delayBetweenSkills);
      return;
    }
  } else {
    typingElement.textContent = currentSkill.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      skillIndex = (skillIndex + 1) % skills.length; 
    }
  }

  setTimeout(typeEffect, isDeleting ? deletingSpeed : typingSpeed);
} 

typeEffect(); 

// icon
const iconlinkedin = document.getElementById("iconlinkedin");

iconlinkedin.addEventListener("click", function() {
  window.open("https://www.linkedin.com/in/annamalai-m-748104297/", "_blank"); 
});

const icongithub = document.getElementById("icongithub");

icongithub.addEventListener("click", function() {
  window.open("https://github.com/Annamalai05", "_blank"); 
});

const iconinstagram = document.getElementById("iconinstagram");

iconinstagram.addEventListener("click", function() {
  window.open("https://www.instagram.com/___waid__", "_blank"); 
});

// email
 const copyIcon = document.getElementById("copyMail");
  const toast = document.getElementById("toast");
  const email = "annamalai1421@gmail.com";

  copyIcon.addEventListener("click", () => {
    navigator.clipboard.writeText(email);

    // Show the toast
    toast.classList.add("show");

    // Hide the toast after 2 seconds
    setTimeout(() => {
      toast.classList.remove("show");
    }, 2000);
  });

 