const itemForm = document.querySelector(".item-form"); 
const itemInput = document.querySelector("#item-input"); 
const itemCount = document.querySelector(".item-count"); 
const shoppingList = document.querySelector(".shopping-list"); 
const clearButton = document.querySelector(".clear-button"); 

console.log(itemForm, itemInput, itemCount, shoppingList, clearButton); 

itemForm.addEventListener("submit", (event) => 
    {
    event.preventDefault(); 


if (itemInput.value === "") {
    return; 
}

const li = document.createElement("li"); 
li.textContent = itemInput.value; 
shoppingList.appendChild(li); 

itemInput.value = "";

updateCount();
});  

function updateCount() {
    const count = shoppingList.querySelectorAll("li").length; 
    const word = count > 1 ? "articles" : "article"; 
    itemCount.textContent = `${count} ${word}`; 
}

clearButton.addEventListener("click", () => 
    {
     shoppingList.textContent = ""; 
     updateCount();   
});