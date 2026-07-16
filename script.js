let shopping = [];

// IDs ko HTML se exact match kiya hai (Btn small letters mein)
let shopping_List = document.getElementById("Shopping-List");
let shopping_Input = document.getElementById("shoppingItem");
let addBTN = document.getElementById("addBtn"); 
let removeBTN = document.getElementById("removeBtn");

let shoppingFunc = () => {
    shopping_List.innerHTML = "";

    for(let y = 0; y < shopping.length; y++){
        let para = `<p>${shopping[y]}</p>`;
        shopping_List.innerHTML += para;
    }
}

// Pehli baar khali list show karne ke liye
shoppingFunc();

let addShopingItem = () => {
    if(shopping_Input.value.trim() === "") {
        return alert("add proper item");
    }

    shopping.push(shopping_Input.value.trim());
    shoppingFunc();
    shopping_Input.value = "";
};

addBTN.addEventListener("click", addShopingItem);

let removeShoppingItem = () => {
    shopping.pop();
    shoppingFunc();
};

removeBTN.addEventListener("click", removeShoppingItem);

shopping_Input.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        addShopingItem();
    }
});