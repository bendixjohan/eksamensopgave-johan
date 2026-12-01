"use strict";

// PULSE SPORT

const sportImage = document.getElementById("sport-image");
const sportVariant = document.getElementById("sport-variant");

const sportBlack = document.getElementById("sport-black");
const sportGreen = document.getElementById("sport-green");
const sportGrey = document.getElementById("sport-grey");


// Sport - Black

sportBlack.addEventListener("click", function () {
    sportImage.src = "img/pulse-sport-black.png";
    sportImage.alt = "PULSE Sport with a black fabric strap";
    sportVariant.textContent = "Graphite black";
});


// Sport - Green

sportGreen.addEventListener("click", function () {
    sportImage.src = "img/pulse-sport-green.png";
    sportImage.alt = "PULSE Sport with a green fabric strap";
    sportVariant.textContent = "Forest green";
});


// Sport - Grey

sportGrey.addEventListener("click", function () {
    sportImage.src = "img/pulse-sport-grey.png";
    sportImage.alt = "PULSE Sport with a grey fabric strap";
    sportVariant.textContent = "Stone grey";
});




// PULSE LIFE

const lifeImage = document.getElementById("life-image");
const lifeVariant = document.getElementById("life-variant");

const lifeBlack = document.getElementById("life-black");
const lifeBlue = document.getElementById("life-blue");
const lifeRed = document.getElementById("life-red");


// Life - Black

lifeBlack.addEventListener("click", function () {
    lifeImage.src = "img/pulse-premium-laeder-sort.png";
    lifeImage.alt = "PULSE Life with a black leather strap";
    lifeVariant.textContent = "Graphite black";
});


// Life - Blue

lifeBlue.addEventListener("click", function () {
    lifeImage.src = "img/pulse-premium-laeder-blaa.png";
    lifeImage.alt = "PULSE Life with a blue leather strap";
    lifeVariant.textContent = "Midnight blue";
});


// Life - Red

lifeRed.addEventListener("click", function () {
    lifeImage.src = "img/pulse-premium-laeder-roed.png";
    lifeImage.alt = "PULSE Life with a red leather strap";
    lifeVariant.textContent = "Burgundy red";
});




// PULSE PREMIUM

const premiumImage = document.getElementById("premium-image");
const premiumVariant = document.getElementById("premium-variant");

const premiumBlack = document.getElementById("premium-black");
const premiumGold = document.getElementById("premium-gold");
const premiumSilver = document.getElementById("premium-silver");


// Premium - Black

premiumBlack.addEventListener("click", function () {
    premiumImage.src = "img/pulse-premium-metal-sort.png";
    premiumImage.alt = "PULSE Premium with a black metal strap";
    premiumVariant.textContent = "Graphite black";
});


// Premium - Gold

premiumGold.addEventListener("click", function () {
    premiumImage.src = "img/pulse-premium-metal-guld.png";
    premiumImage.alt = "PULSE Premium with a gold metal strap";
    premiumVariant.textContent = "Champagne gold";
});


// Premium - Silver

premiumSilver.addEventListener("click", function () {
    premiumImage.src = "img/pulse-premium-metal-soelv.png";
    premiumImage.alt = "PULSE Premium with a silver metal strap";
    premiumVariant.textContent = "Silver";
});