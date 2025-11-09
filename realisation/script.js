const searchINPUT = document.getElementById("searchINPUT");
const itemContainer = document.querySelector(".boxContainer");
const allItems = document.getElementById("AllItems");
const cat1 = document.getElementById("cat1");
const cat2 = document.getElementById("cat2");
const cat3 = document.getElementById("cat3");
const cat4 = document.getElementById("cat4");
let ProductsNum;
const api = 'https://fakestoreapi.com/products/';
let menCloth = [];
let womenCloth = [];
let jewelery = [];
let electronics = [];
let displayId = 0;
let array = [menCloth, womenCloth, jewelery, electronics];
let searchedFor = [];

fetch(api)
  .then(res => res.json())
  .then(json => {
    ProductsNum = json.length;
    for (let i = 0; i < ProductsNum; i++) {
      if (json[i].category === "men's clothing") {
        menCloth.push(json[i]);
      } else if (json[i].category === "women's clothing") {
        womenCloth.push(json[i]);
      } else if (json[i].category === "electronics") {
        electronics.push(json[i]);
      } else if (json[i].category === "jewelery") {
        jewelery.push(json[i]);
      }
    }


    


    displayItems();
  });

function displayItems() {
    itemContainer.innerHTML = ``;
   let toDisplay;
  if (displayId === 0) {
    toDisplay = menCloth.concat(womenCloth, jewelery, electronics);
  } else if (displayId === 1) {
    toDisplay = menCloth;
  } else if (displayId === 2) {
    toDisplay = womenCloth;
  } else if (displayId === 3) {
    toDisplay = jewelery;
  } else if (displayId === 4) {
    toDisplay = electronics;
  } else if (displayId === 5) {
    toDisplay = searchedFor;
  }



 

  
  toDisplay.forEach(j => {
    let newBox = document.createElement("div");
    newBox.classList.add("box");
    itemContainer.appendChild(newBox);
    newBox.innerHTML = `<img src="${j.image}"> <span><h3>${j.title}</h3><br><h2>$${j.price}</h2></span>`;
  });
}


const buttons = [allItems, cat1, cat2, cat3, cat4];

function setActiveButton(clickedBtn) {
    buttons.forEach(btn => btn.classList.remove("active"));
    clickedBtn.classList.add("active"); 
}

allItems.onclick = () => { displayId = 0; displayItems(); setActiveButton(allItems); };
cat1.onclick = () => { displayId = 1; displayItems(); setActiveButton(cat1); };
cat2.onclick = () => { displayId = 2; displayItems(); setActiveButton(cat2); };
cat3.onclick = () => { displayId = 3; displayItems(); setActiveButton(cat3); };
cat4.onclick = () => { displayId = 4; displayItems(); setActiveButton(cat4); };



 searchINPUT.addEventListener("input", function(){
      const searchText = searchINPUT.value.toLowerCase();
      searchedFor = [];
      array.forEach(A=>A.forEach(P=>{
        if ((P.title || "").toLowerCase().includes(searchText)){
          searchedFor.push(P);
          
        }
      }))
      displayId = 5;
          displayItems()

    })
