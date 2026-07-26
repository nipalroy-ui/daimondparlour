/* ======================================
   DIAMOND BEAUTY SALON
   script.js
====================================== */

// Loader

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 800);

});


// Accordion (Price Show / Hide)

const accordions = document.querySelectorAll(".accordion");

accordions.forEach((accordion) => {

    accordion.addEventListener("click", function () {

        this.classList.toggle("active");

        let panel = this.nextElementSibling;

        if (panel.style.maxHeight) {

            panel.style.maxHeight = null;

            panel.classList.remove("active");

        } else {

            panel.style.maxHeight = panel.scrollHeight + "px";

            panel.classList.add("active");

        }

    });

});


// Animated Counter

const counters = document.querySelectorAll(".counter");

const speed = 100;

counters.forEach((counter) => {

    const updateCount = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = Math.ceil(target / speed);

        if (count < target) {

            counter.innerText = count + increment;

            setTimeout(updateCount, 20);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCount();

});


// Sticky Header

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 100) {

        header.style.background = "#000";

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.5)";

    } else {

        header.style.background = "rgba(0,0,0,.75)";

        header.style.boxShadow = "none";

    }

});


// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});
/* ===============================
   GALLERY LIGHTBOX
================================ */

const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach((img) => {

    img.addEventListener("click", () => {

        const overlay = document.createElement("div");
        overlay.className = "lightbox";

        overlay.innerHTML = `
            <span class="close-lightbox">&times;</span>
            <img src="${img.src}" class="lightbox-img">
        `;

        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => {
            overlay.remove();
        });

    });

});


/* ===============================
SCROLL REVEAL
================================ */

const reveals = document.querySelectorAll("section");

function revealSection(){

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(section=>{

        const top = section.getBoundingClientRect().top;

        if(top < trigger){

            section.style.opacity="1";
            section.style.transform="translateY(0)";

        }

    });

}

reveals.forEach(section=>{

    section.style.opacity="0";
    section.style.transform="translateY(60px)";
    section.style.transition="all .8s ease";

});

window.addEventListener("scroll",revealSection);

revealSection();


/* ===============================
BACK TO TOP BUTTON
================================ */

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.cssText=`
position:fixed;
left:20px;
bottom:25px;
width:55px;
height:55px;
border:none;
border-radius:50%;
background:#d4af37;
color:#000;
font-size:24px;
cursor:pointer;
display:none;
z-index:9999;
`;

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


/* ===============================
AUTO GALLERY ANIMATION
================================ */

let gallery=document.querySelectorAll(".gallery img");

gallery.forEach((img,index)=>{

img.style.animationDelay=(index*.2)+"s";

img.style.animation="fadeInUp 1s forwards";

});


/* ===============================
WHATSAPP BUTTON EFFECT
================================ */

const whatsapp=document.querySelector(".whatsapp");

setInterval(()=>{

whatsapp.style.transform="scale(1.15)";

setTimeout(()=>{

whatsapp.style.transform="scale(1)";

},500);

},3000);


/* ===============================
END
================================ */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".gallery-item img").forEach(img => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});