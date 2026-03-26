 export const productlocators={

    settingsicon : ".bm-burger-button",
    logoutbutton : "#logout_sidebar_link",
    aboutbutton : "#about_sidebar_link",
requestdemobutton : "button:has-text('Request a demo'):visible",
 tryiffreebutton : "button:has-text('Try it free'):visible",
 productnames: ".inventory_item_name ",    
 productdescription: ".inventory_item_desc",
 productprice: ".inventory_item_price",
 addtocartbutton: ".btn.btn_small.btn_inventory ",
 filtericon: "[data-test='product-sort-container']",
 filterNameAtoZ: "option[value='az']",
 filterNameZtoA: "option[value='za']",
filterPriceLowtoHigh: "option[value='lohi']",
filterPriceHightoLow: "option[value='hilo']",
carticon: ".shopping_cart_container"
};
console.log(productlocators.filtericon);
//console.log(productlocators);
//console.log("count"+productlocators.productnames.length+"count "+productlocators.addtocartbutton.length);