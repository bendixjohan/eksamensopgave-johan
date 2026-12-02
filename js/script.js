"use strict";

"use strict";

// ARRAY MED PRODUKTVARIANTER

const products = [

    // PULSE SPORT

    {
        model: "sport",
        name: "PULSE Sport",
        color: "Graphite black",
        price: 1299,
        image: "img/pulse-sport-black.png",
        button: "sport-black",
        default: true
    },

    {
        model: "sport",
        name: "PULSE Sport",
        color: "Forest green",
        price: 1299,
        image: "img/pulse-sport-green.png",
        button: "sport-green",
        default: false
    },

    {
        model: "sport",
        name: "PULSE Sport",
        color: "Stone grey",
        price: 1299,
        image: "img/pulse-sport-grey.png",
        button: "sport-grey",
        default: false
    },


    // PULSE LIFE

    {
        model: "life",
        name: "PULSE Life",
        color: "Graphite black",
        price: 1499,
        image: "img/pulse-premium-laeder-sort.png",
        button: "life-black",
        default: true
    },

    {
        model: "life",
        name: "PULSE Life",
        color: "Midnight blue",
        price: 1499,
        image: "img/pulse-premium-laeder-blaa.png",
        button: "life-blue",
        default: false
    },

    {
        model: "life",
        name: "PULSE Life",
        color: "Burgundy red",
        price: 1499,
        image: "img/pulse-premium-laeder-roed.png",
        button: "life-red",
        default: false
    },


    // PULSE PREMIUM

    {
        model: "premium",
        name: "PULSE Premium",
        color: "Graphite black",
        price: 1799,
        image: "img/pulse-premium-metal-sort.png",
        button: "premium-black",
        default: true
    },

    {
        model: "premium",
        name: "PULSE Premium",
        color: "Champagne gold",
        price: 1799,
        image: "img/pulse-premium-metal-guld.png",
        button: "premium-gold",
        default: false
    },

    {
        model: "premium",
        name: "PULSE Premium",
        color: "Silver",
        price: 1799,
        image: "img/pulse-premium-metal-soelv.png",
        button: "premium-silver",
        default: false
    }

];


// FUNKTION TIL OPDATERING AF PRODUKTKORT

function updateProduct(product) {

    const image = document.getElementById(product.model + "-image");
    const name = document.getElementById(product.model + "-name");
    const color = document.getElementById(product.model + "-variant");
    const price = document.getElementById(product.model + "-price");

    image.src = product.image;
    image.alt = product.name + " - " + product.color;

    name.textContent = product.name;
    color.textContent = product.color;
    price.textContent = product.price.toLocaleString("da-DK") + " kr.";

}


// FOREACH TIL COLORPICKER

products.forEach(function (product) {

    const button = document.getElementById(product.button);

    button.addEventListener("click", function () {

        updateProduct(product);

    });

    // Viser standardvarianten ved indlæsning

    if (product.default === true) {

        updateProduct(product);

    }

});