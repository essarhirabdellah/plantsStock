import { lsData } from "./main.js";
let elmKpiSection = document.querySelector('#kpi-stock')

function stockCard(tilte,rsultNumber) {
// 2️⃣ Column
const col = document.createElement('div');
col.classList.add('sm:col-6', 'mb-3', 'sm:mb-0');

// 3️⃣ Card
const card = document.createElement('div');
card.classList.add('card');

// 4️⃣ Card body
const cardBody = document.createElement('div');
cardBody.classList.add('card-body');

// 5️⃣ Card title
const cardTitle = document.createElement('h4');
cardTitle.classList.add('card-title');
cardTitle.textContent = `${tilte}`;

// 6️⃣ Card text
const cardText = document.createElement('p');
cardText.classList.add('card-text');
cardText.textContent = `${rsultNumber}`;


// 8️⃣ Assemble everything (inside out)
cardBody.append(cardTitle, cardText);
card.append(cardBody);
col.append(card);

// 9️⃣ Add to the page
elmKpiSection.append(col);
}
let a =0
export function stockKpi(stock) {
        console.log(++a)
    elmKpiSection.textContent = ""
    //number plants types
    let numPlant = stock.length
    stockCard('stock plant types:',numPlant)
    //count the total qoutety
    let totalQountitystock = stock.reduce((acc,elm)=>{
         return elm.quantity + acc
    },0)
    stockCard('stock plant quantity:',totalQountitystock)
    let totalpricestock = stock.reduce((acc,elm)=>{
         return elm.price + acc
    },0)
    stockCard('stock total price (DH):',totalpricestock)
    
}
stockKpi(JSON.parse(localStorage.getItem("datakeystorgedata")))
