
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle){
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

let slideIndex = 0;
function showSlides() {
  let slides = 

document.querySelectorAll(".slider img");
  slides.forEach((slide, index) => {
    slide.style.display = "none";
  });
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  if(slides[slideIndex-1]){
    slides[slideIndex-1].style.display = "block";
  }
  setTimeout(showSlides, 5000); // كل 5 ثواني
}
if(document.querySelector(".slider")){
  showSlides();
}


function validateLogin(event){
  event.preventDefault();
  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value.trim();

  if(email === "" || password === ""){
    showToast("الرجاء ملء جميع الحقول!");
    return false;
  }

  // تحقق بسيط للإيميل
  if(!email.includes("@")){
    showToast("البريد الإلكتروني غير صالح!");
    return false;
  }

  showToast("تم تسجيل الدخول بنجاح ✅");
  return true;
}

function validateRegister(event){
  event.preventDefault();
  let name = document.getElementById("regName").value.trim();
  let email = document.getElementById("regEmail").value.trim();
  let password = document.getElementById("regPassword").value.trim();

  if(name === "" || email === "" || password === ""){
    showToast("الرجاء ملء جميع الحقول!");
    return false;
  }


  if(password.length < 6){
    showToast("كلمة المرور يجب أن تكون 6 أحرف على الأقل!");
    return false;
  }

  showToast("تم إنشاء الحساب بنجاح 🎉");
  return true;
}

// =======================
// Toast Notification
// =======================
function showToast(message){
  let toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;
  document.body.appendChild(toast);

  setTimeout(() => {

    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
