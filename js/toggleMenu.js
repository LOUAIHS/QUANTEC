document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.querySelector(".toggle-menu");
    const navMenu = document.querySelector(".Header nav ul");
    const navLinks = document.querySelectorAll(".Header nav ul li a");

    if (toggleBtn && navMenu) {
        toggleBtn.addEventListener("click", function () {
            navMenu.classList.toggle("show");
        });

        navLinks.forEach(link => {
            link.addEventListener("click", function () {
                navMenu.classList.remove("show");
            });
        });
    }
});



var myForm = document.getElementById('landing-form');
var SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxrR6gu86IZiEtKE-3N8mUF9UI0swodg1nLDQ5PT8i-WLu-FatvjorF1Do2Qntx60x1RA/exec";

myForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var submitBtn = myForm.querySelector('.submit');
    submitBtn.value = "جاري الإرسال...";
    submitBtn.disabled = true;

    var formData = new FormData(myForm);

    fetch(SCRIPT_URL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors'
    })
        .then(() => {
            alert("تم تسجيل بياناتك بنجاح!");
            myForm.reset();
        })
        .catch(error => {
            console.error("خطأ:", error);
            alert("حدث خطأ، حاول مرة أخرى.");
        })
        .finally(() => {
            submitBtn.value = "سجل الان";
            submitBtn.disabled = false;
        });
});