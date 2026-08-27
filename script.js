let apicard = document.querySelector(".apicard");

let productCount = document.querySelector("#productCount");

let searchInput = document.querySelector("#searchInput");

let searchButton = document.querySelector("#searchButton");

let allButton = document.querySelector("#allButton");

let menButton = document.querySelector("#menButton");

let womenButton = document.querySelector("#womenButton");

let jewelleryButton =
    document.querySelector("#jewelleryButton");

let electronicsButton =
    document.querySelector("#electronicsButton");

let lowHigh = document.querySelector("#lowHigh");

let highLow = document.querySelector("#highLow");


let jsData = [];



fetch("https://fakestoreapi.com/products/")

    .then(function(response) {

        return response.json();

    })

    .then(function(data) {

        jsData = data;

        productCount.innerText =
            "Total Products: " + jsData.length;

        displayProducts(jsData.slice(0, 5));

    });




function displayProducts(products) {

    apicard.innerText = "";

    products.forEach(function(product) {

        // Card

        let card =
            document.createElement("div");

        card.className = "card";


        // Image

        let image =
            document.createElement("img");

        image.src = product.image;


        // Title

        let title =
            document.createElement("h2");

        title.innerText = product.title;


        // Category

        let category =
            document.createElement("p");

        category.innerText =
            "Category: " + product.category;


        // Description

        let description =
            document.createElement("p");

        description.innerText =
            product.description;


        // Price

        let price =
            document.createElement("p");

        price.className = "price";

        price.innerText =
            "$" + product.price;


        // Add to Cart Button

        let cartButton =
            document.createElement("button");

        cartButton.className = "cart";

        cartButton.innerText =
            "Add to Cart";


        // Add everything to card

        card.append(
            image,
            title,
            category,
            description,
            price,
            cartButton
        );


        // Add card to page

        apicard.append(card);

    });
}




searchButton.addEventListener(
    "click",
    function() {

        let searchText =
            searchInput.value.toLowerCase();


        let result =
            jsData.filter(function(product) {

                return product.title
                    .toLowerCase()
                    .includes(searchText);

            });


        displayProducts(result);

    }
);



allButton.addEventListener(
    "click",
    function() {

        displayProducts(jsData);

    }
);



menButton.addEventListener(
    "click",
    function() {

        let result =
            jsData.filter(function(product) {

                return product.category ===
                    "men's clothing";

            });


        displayProducts(result);

    }
);



womenButton.addEventListener(
    "click",
    function() {

        let result =
            jsData.filter(function(product) {

                return product.category ===
                    "women's clothing";

            });


        displayProducts(result);

    }
);



jewelleryButton.addEventListener(
    "click",
    function() {

        let result =
            jsData.filter(function(product) {

                return product.category ===
                    "jewelery";

            });


        displayProducts(result);

    }
);



electronicsButton.addEventListener(
    "click",
    function() {

        let result =
            jsData.filter(function(product) {

                return product.category ===
                    "electronics";

            });


        displayProducts(result);

    }
);




lowHigh.addEventListener(
    "click",
    function() {

        let result = [...jsData];


        result.sort(function(a, b) {

            return a.price - b.price;

        });


        displayProducts(result);

    }
);




highLow.addEventListener(
    "click",
    function() {

        let result = [...jsData];


        result.sort(function(a, b) {

            return b.price - a.price;

        });


        displayProducts(result);

    }
);