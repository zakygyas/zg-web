/* ===============================
   NOVATUBE PREMIUM APP
================================= */

// ===============================
// SIDEBAR TOGGLE
// ===============================

const sidebar = document.getElementById("sidebar");
const toggle = document.getElementById("toggleSidebar");

let open = true;

toggle.addEventListener("click", () => {

    open = !open;

    if(open){

        sidebar.style.width = "240px";
        sidebar.style.opacity = "1";
        document.querySelector(".content").style.marginLeft = "290px";

    }else{

        sidebar.style.width = "80px";

        sidebar.style.opacity = ".95";

        document.querySelector(".content").style.marginLeft = "120px";

        sidebar.querySelectorAll("a").forEach(link=>{

            link.innerHTML = link.querySelector("i").outerHTML;

        });

    }

});

// ===============================
// SEARCH
// ===============================

const search = document.querySelector(".search input");
const cards = document.querySelectorAll(".card");

search.addEventListener("keyup",function(){

    let keyword = this.value.toLowerCase();

    cards.forEach(card=>{

        let title = card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(keyword)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

});

// ===============================
// CARD HOVER
// ===============================

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});

// ===============================
// RIPPLE BUTTON
// ===============================

document.querySelectorAll(".btn").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const x=e.clientX-this.offsetLeft;

const y=e.clientY-this.offsetTop;

ripple.style.left=x+"px";

ripple.style.top=y+"px";

ripple.className="ripple";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

// ===============================
// PARALLAX HERO
// ===============================

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero");

hero.style.backgroundPositionY=window.scrollY*.4+"px";

});

// ===============================
// SCROLL REVEAL
// ===============================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".card").forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});

// ===============================
// RANDOM VIEWS
// ===============================

document.querySelectorAll(".info p").forEach(item=>{

let n=Math.floor(Math.random()*900)+100;

item.innerHTML=`Nova Studio • ${n}K views`;

});

// ===============================
// CATEGORY ACTIVE
// ===============================

document.querySelectorAll(".categories button").forEach(btn=>{

btn.onclick=function(){

document.querySelector(".categories .active").classList.remove("active");

this.classList.add("active");

}

});

// ===============================
// NOTIFICATION
// ===============================

const bell=document.querySelector(".fa-bell");

bell.onclick=()=>{

toast("🔔 Tidak ada notifikasi baru");

};

function toast(text){

let div=document.createElement("div");

div.className="toast";

div.innerHTML=text;

document.body.appendChild(div);

setTimeout(()=>{

div.classList.add("show");

},100);

setTimeout(()=>{

div.remove();

},3000);

}

// ===============================
// WATCH BUTTON
// ===============================

document.querySelector(".primary").onclick=function(){

toast("▶ Memutar video premium...");

}

// ===============================
// DARK MODE
// ===============================

const avatar=document.querySelector(".avatar");

let dark=true;

avatar.onclick=()=>{

dark=!dark;

if(dark){

document.body.classList.remove("light");

toast("🌙 Dark Mode");

}else{

document.body.classList.add("light");

toast("☀ Light Mode");

}

};

// ===============================
// BACK TO TOP
// ===============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="topButton";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.opacity="1";

}else{

topBtn.style.opacity="0";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

console.log("NovaTube Premium Loaded 🚀");

document.querySelectorAll(".thumbnail").forEach(item=>{

    const video=item.querySelector("video");

    item.addEventListener("mouseenter",()=>{

        if(video){

            video.currentTime=0;
            video.play();

        }

    });

    item.addEventListener("mouseleave",()=>{

        if(video){

            video.pause();
            video.currentTime=0;

        }

    });

});