let body = document.querySelector("body");
let sections = document.querySelectorAll("section");
// subMenu

let liHome = document.querySelector("li.home");
let subMenueHome = document.querySelector("div.sub-menu-home-container");


liHome.addEventListener("mouseenter", subMenuBack);
liHome.addEventListener("mouseleave", subMenuBack2);

function subMenuBack() {
    subMenueHome.classList.remove("unvisible");
    subMenueHome.classList.add("visible");
}

function subMenuBack2() {
    subMenueHome.classList.remove("visible");
    subMenueHome.classList.add("unvisible");
}


// sticky header

let header = document.querySelector("header");
let logo = document.querySelector("div.logo img");
let logoSrc = logo.getAttribute("src");
logoSrc2 = logoSrc;

let As = document.querySelectorAll("div.all-of-header header div.header-row ul.nav nav li a");

let menuAs = document.querySelectorAll("div.all-of-header header div.header-row ul#nav-important nav li a");
let is = document.querySelectorAll("div.all-of-header header div.header-row i");
// slide-show
let slideShow = document.querySelector(".slide-show");
let redCar = document.querySelector("div.hide");
let blueCar = document.querySelector("div.hide2");

let nextBtn = document.querySelector("div.right-arrow");
let prevBtn = document.querySelector("div.left-arrow");
let indexBtn = 0;

// mobile-menu

let mobileMenuIcon = document.querySelector(".mobile-menu .mobile-menu-icon i");
let contentOfMobileMenu = document.querySelector("div.content-of-mobile-menu");

let homeLinkMobile = document.querySelector("li.home-mobile a");
let subMenuMobile = document.querySelector("ul.sub-menu-mobile");

let subMenuMobileFlag = true;
let mobileMenuIconFlag = true;

// Feature Car section
let featureCarCard = document.querySelector("div.feature-car-card");
let featureCarCards = document.querySelectorAll("div.feature-car-card");


let buttonPrev = document.querySelector("div.button-prev");
let buttonNext = document.querySelector("div.button-next");
// Feature Car section Bog
let carInfo =document.querySelectorAll("div.feature-car-card-info");

// fix-object 
// uper

let fixObject=document.querySelector("div.fix-object");


// events
window.addEventListener("scroll", headerChange);
window.addEventListener("scroll", carMove);
window.addEventListener("scroll", mobileMenuIconChangeColor);
for (let menuA of menuAs) {
    menuA.addEventListener("mouseenter", hoverAtagMenue);
    menuA.addEventListener("mouseleave", hoverLeave);
}

nextBtn.addEventListener("click", nextBtnChange);
prevBtn.addEventListener("click", prevBtnChange);


mobileMenuIcon.addEventListener("click", changeIconMobileMenu);

homeLinkMobile.addEventListener("click", showHideSubMenuMobile);



buttonPrev.addEventListener("click", buttonsFunction);
buttonNext.addEventListener("click", buttonsFunction);

// for (const i of featureCarCards) {
//     i.addEventListener("mouseover",clieaInt);
//     i.addEventListener("mouseleave",setInt);
// }

// buttonNext.addEventListener("mouseover",clieaInt);
// buttonNext.addEventListener("mouseleave",setInt);

// buttonPrev.addEventListener("mouseover",clieaInt);
// buttonPrev.addEventListener("mouseleave",setInt);


window.addEventListener("scroll",fixObjectChange);
fixObject.addEventListener("click",fixObjectChange2);

















// functions
function headerChange() {
    if (window.scrollY > 170) {
        header.classList.replace("position-relative", "position-sticky");
        header.classList.add("header-sticky-change");
        header.classList.add("shadow");
        header.style.padding = "15px 0";
        logo.setAttribute("src", "img/logo-dark.webp");
        for (let menuA of menuAs) {
            menuA.classList.add("color-black");
            // menuA.classList.add("color-of-a-sticky-header");
        }
        for (const i of is) {
            i.classList.add("color-black");
        }

    }
    else {
        header.classList.replace("position-sticky", "position-relative");
        header.classList.remove("header-sticky-change");
        header.classList.remove("shadow");
        header.style.padding = "30px 0";
        logo.setAttribute("src", logoSrc2);
        for (let menuA of menuAs) {
            menuA.classList.remove("color-black")
            // menuA.classList.remove("color-of-a-sticky-header");
        }
        // this.classList.remove("color-black");
        for (const i of is) {
            i.classList.add("color-white");
            i.classList.remove("color-black");
        }
    }
}
redCar.classList.add("animation-red-car");
blueCar.classList.add("animation-blue-car");
blueCar.classList.add("animation-blue-car-2");


let redCarImg = document.getElementById("red-car");
let blueCarImg = document.getElementById("blue-car");

function carMove() {
    if (window.scrollY <= 500) {
        redCar.classList.add("right-0", "transition");
        blueCar.classList.add("left-0", "transition");
        redCar.classList.add("animation-red-car");
        blueCar.classList.add("animation-blue-car");
        blueCar.classList.remove("animation-blue-car-2");
    }
    else {
        redCar.classList.remove("right-0");
        blueCar.classList.remove("left-0");
        redCar.classList.remove("animation-red-car");
        blueCar.classList.remove("animation-blue-car");
        blueCar.classList.remove("animation-blue-car-2");


    }
}

function hoverAtagMenue() {
    if (window.scrollY <= 170) {

        this.classList.add("color-main");
    }
    else {
        this.classList.remove("color-black");
        this.classList.remove("color-white");
        this.classList.add("color-main");
    }

}


function hoverLeave() {
    if (window.scrollY <= 170) {
        this.classList.replace("color-main", "color-white");
    }
    else {
        this.classList.remove("color-main");
        this.classList.add("color-black")
        this.classList.add("color-white")
    }
}

function nextBtnChange() {
    if (indexBtn == 0) {
        redCarImg.setAttribute("src", "img/left-black-car.webp");
        blueCarImg.setAttribute("src", "img/right-orange-car.webp");
        indexBtn++;
    }

    else {
        redCarImg.setAttribute("src", "img/red-car.webp");
        blueCarImg.setAttribute("src", "img/blue-car.webp");
        indexBtn = 0;
    }
}

function prevBtnChange() {
    if (indexBtn == 0) {
        redCarImg.setAttribute("src", "img/left-black-car.webp");
        blueCarImg.setAttribute("src", "img/right-orange-car.webp");
        indexBtn++;
    }
    else {
        redCarImg.setAttribute("src", "img/red-car.webp");
        blueCarImg.setAttribute("src", "img/blue-car.webp");
        indexBtn = 0;
    }

}

function changeIconMobileMenu() {
    if (mobileMenuIconFlag == true) {
        mobileMenuIcon.classList.remove("fa-bars", "fa");
        mobileMenuIcon.classList.add("fas", "fa-times");
        contentOfMobileMenu.classList.remove("visually-hidden");

        for (let section of sections) {
            section.style.filter = "blur(5px)";
            section.style.pointerEvents = "none";
        }

        mobileMenuIconFlag = false;
    }
    else {
        mobileMenuIcon.classList.add("fa-bars", "fa");
        mobileMenuIcon.classList.remove("fas", "fa-times");
        contentOfMobileMenu.classList.add("visually-hidden");
        for (let section of sections) {
            section.style.filter = "blur(0)";
            section.style.pointerEvents = "";
        }


        mobileMenuIconFlag = true;
    }

}

function mobileMenuIconChangeColor() {
    if (window.scrollY > 170) {
        mobileMenuIcon.style.background = "#DD2B2E";
    }
    else {
        mobileMenuIcon.style.background = "transparent";
    }
}

let homeLinkMobileAtt = homeLinkMobile.getAttribute("href");
function showHideSubMenuMobile() {
    if (subMenuMobileFlag == true) {
        subMenuMobile.style.height = "150px";
        homeLinkMobile.setAttribute("href", homeLinkMobileAtt);

        subMenuMobileFlag = false;
    }
    else {
        subMenuMobile.style.height = "0px";
        subMenuMobileFlag = true;
        homeLinkMobile.setAttribute("href", "#sub-menu-place2");

    }
}

let featureCarCardWidth = featureCarCard.offsetWidth;
let secondMove=0;
function buttonsFunction() {
    console.log(window.innerWidth);
    
    let index =parseInt(this.getAttribute("data-num"));
    let firstMove=index * featureCarCardWidth
    secondMove=secondMove+firstMove;
    
    if(secondMove > 0 ){
        this.classList.add("pointer-events-none")
    } 
    else{
        buttonNext.classList.remove("pointer-events-none")
    }
    if(window.innerWidth>992){
        if(secondMove ==( featureCarCards.length-4)*firstMove){
            this.classList.add("pointer-events-none")
        } 
        else{
            buttonPrev.classList.remove("pointer-events-none")
        }
    }
    else if(window.innerWidth>768){
        if(secondMove ==( featureCarCards.length-3)*firstMove){
            this.classList.add("pointer-events-none")
        } 
        else{
            buttonPrev.classList.remove("pointer-events-none")
        }
    }
    else if(window.innerWidth>=576){
        if(secondMove ==( featureCarCards.length-2)*firstMove){
            this.classList.add("pointer-events-none")
        } 
        else{
            buttonPrev.classList.remove("pointer-events-none")
        }
    }
    else{
        if(secondMove ==( featureCarCards.length-1)*firstMove){
            this.classList.add("pointer-events-none")
        } 
        else{
            buttonPrev.classList.remove("pointer-events-none")
        }
    }
    for (const i of featureCarCards) {
        
        i.style.transform = `translateX(${secondMove}px)`
    }
    
     
    
}



// let moveCards=setInterval(buttonPrevFunction,4000);

// function setInt(){
//     moveCards=setInterval(buttonPrevFunction,4000);
//     // this.style.bottom="0px";
    
    
// }

// function clieaInt(){
//     clearInterval(moveCards);
//     // this.style.bottom="-40px";
    
// }



buttonPrev.addEventListener("mouseover", function(){
    // clearInterval(moveCards);
})
buttonNext.addEventListener("mouseover", function(){
    // clearInterval(moveCards);
})

function fixObjectChange(){
    if(window.scrollY>800){
    fixObject.classList.remove("unvisible");
    // fixObjectChange3();
}
else if(window.scrollY<1){

    fixObjectChange3();
}
else{
    fixObject.classList.add("unvisible");
}

}


function fixObjectChange2(){
    fixObject.classList.add("top-500");
}

function fixObjectChange3(){
    fixObject.classList.remove("top-500");
}