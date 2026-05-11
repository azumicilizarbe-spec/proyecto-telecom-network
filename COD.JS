// ============================
// TELECOM NETWORK PERU
// JavaScript Premium
// ============================


// ===== HEADER EFECTO SCROLL =====

window.addEventListener("scroll", function(){

    const header = document.querySelector("header");

    header.classList.toggle(
        "sticky",
        window.scrollY > 50
    );

});


// ===== ANIMACIÓN DE APARICIÓN =====

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

const hiddenElements = document.querySelectorAll(
".card, .stat-box, .about-box, .service-card"
);

hiddenElements.forEach((el)=>
observer.observe(el)
);


// ===== EFECTO TYPEWRITER HERO =====

const heroTitle = document.querySelector(".hero h1");

if(heroTitle){

    const text =
    "Networking Enterprise & Collaboration";

    let index = 0;

    heroTitle.innerHTML = "";

    function typeWriter(){

        if(index < text.length){

            heroTitle.innerHTML += text.charAt(index);

            index++;

            setTimeout(typeWriter, 70);

        }

    }

    typeWriter();

}


// ===== BOTÓN SCROLL ARRIBA =====

const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = "↑";

document.body.appendChild(scrollBtn);

scrollBtn.classList.add("scroll-top");

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 300){

        scrollBtn.style.display = "block";

    }

    else{

        scrollBtn.style.display = "none";

    }

});

scrollBtn.addEventListener("click", ()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});


// ===== EFECTO PARALLAX =====

window.addEventListener("scroll", ()=>{

    const hero = document.querySelector(".hero");

    let offset = window.pageYOffset;

    hero.style.backgroundPositionY =
    offset * 0.5 + "px";

});


// ===== MENSAJE FORMULARIO =====

const form = document.querySelector("form");

if(form){

    form.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert(
        "Mensaje enviado correctamente."
        );

        form.reset();

    });

}


// ===== EFECTO CONTADOR =====

const counters = document.querySelectorAll(".stat-box h2");

counters.forEach((counter)=>{

    const updateCounter = ()=>{

        const target =
        +counter.innerText.replace("+","")
        .replace("%","");

        const current =
        +counter.getAttribute("data-count") || 0;

        const increment = target / 50;

        if(current < target){

            const value =
            Math.ceil(current + increment);

            counter.setAttribute(
            "data-count",
            value
            );

            if(counter.innerText.includes("%")){

                counter.innerText = value + "%";

            }

            else if(counter.innerText.includes("+")){

                counter.innerText = "+" + value;

            }

            else{

                counter.innerText = value;

            }

            setTimeout(updateCounter,40);

        }

    };

    updateCounter();

});


// ===== EFECTO BRILLO EN TARJETAS =====

const cards = document.querySelectorAll(".card");

cards.forEach((card)=>{

    card.addEventListener("mousemove",(e)=>{

        const x = e.offsetX;
        const y = e.offsetY;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(124,58,237,0.25),
        #18181B 40%)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.background = "#18181B";

    });

});


// ===== CONSOLE =====

console.log(
"TELECOM NETWORK PERU WEB PREMIUM"
);