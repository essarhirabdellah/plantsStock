import {fetchfile} from './datamagment.js'
//html elements============================================
let elmbodycards = document.querySelector('#show-cards')
let plant_category_option = document.querySelector('.myplantcategory')
//=========================================================
 let newplantsdata = []
// localStorage.setItem('newplants',JSON.stringify(newplantsdata))
function createCard(element, plant) {
    // Main card
    let card = document.createElement('div');
    card.classList.add('card');
    card.style.width = '18rem';

    // Image
    let image = document.createElement('img');
    image.src = plant.image;
    image.classList.add('card-img-top');

    // Card body (title + scientific name)
    let cardBody = document.createElement('div');
    cardBody.classList.add('card-body');

    let title = document.createElement('h4');
    title.classList.add('card-title');
    title.textContent = plant.name;

    let scientificName = document.createElement('p');
    scientificName.classList.add('card-text');
    scientificName.textContent = plant.scientificName;

    cardBody.append(title, scientificName);

    // Info list
    let ulInfo = document.createElement('ul');
    ulInfo.classList.add('list-group', 'list-group-flush');

    let liCategory = document.createElement('li');
    liCategory.classList.add('list-group-item');
    liCategory.textContent = `category :${plant.category}`;

    let liQuantity = document.createElement('li');
    liQuantity.classList.add('list-group-item');
    liQuantity.textContent = `quantity :${plant.quantity}`;

    let liPrice = document.createElement('li');
    liPrice.classList.add('list-group-item');
    liPrice.textContent = `price :${plant.price} DH`;

    ulInfo.append(liCategory, liQuantity, liPrice);

    // Footer with buttons
    let footer = document.createElement('div');
    footer.classList.add('card-body', 'flex-row', 'gap-4');

    let buttonEdit = document.createElement('button');
    buttonEdit.type = 'button';
    buttonEdit.classList.add('btn-outline', 'theme-success');
    buttonEdit.textContent = 'edit';

    let buttonRemove = document.createElement('button');
    buttonRemove.type = 'button';
    buttonRemove.classList.add('btn-subtle', 'theme-danger');
    buttonRemove.textContent = 'remove';

    footer.append(buttonEdit, buttonRemove);

    // Warning if low stock
    if (plant.quantity < 5) {
        let warning = document.createElement('span');
        warning.classList.add('chip', 'theme-danger');
        warning.textContent = 'few quantity';
        cardBody.append(warning);
    }

    // Assemble everything
    card.append(image, cardBody, ulInfo, footer);
    element.append(card);
}
//=========================================================
function printalldata(plants) {
    elmbodycards.textContent = ""
    let list_of_category = []
    for (let plant of plants) {
        if (!list_of_category.includes(plant.category)) {
            list_of_category.push(plant.category)
            plant_category_option.insertAdjacentHTML('beforeend',`<option selected>${plant.category}</option>`)
        }
       createCard(elmbodycards, plant) 
    }
}
let plantsdata
async function gettCards() {
    try{
            let plantsFromdata = await fetchfile()
            //get array of plants from json obj
            plantsdata = plantsFromdata.plants
            //save the varble in local
            if (!'plants' in localStorage) {
                localStorage.setItem('plants',JSON.stringify(plantsdata))
            }
            
    }
    catch(eroor){
      console.log(eroor)
    }
}
gettCards()
//call function of print the data
printalldata(JSON.parse(localStorage.getItem('plants')))
//====== verifaction ================================================
// form for add plant
const form = document.getElementById('plantForm');
//...................................................................
const REGEX = {
    // Name: 2-50 chars, letters, spaces, accents, apostrophe, hyphen
    name: /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/,
    
    // Scientific name: same as name but optional
    scientificName:  /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/,
     // Category: must be one of the allowed values
      category: /^(Plante d'intérieur|Aromatique|Arbre fruitier|Succulente|Plante ornementale)$/,

    // Price: positive number, up to 2 decimals (ex: 15, 15.5, 15.50)
    price: /^\d+$/,
    
    // Quantity: whole positive number (0 or more)
    quantity: /^\d+$/,
    
    // Image URL: valid http/https URL
    image:  /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp|svg)(\?.*)?$/i,
    
   
};
function verefaitform(e,validlist) {
    e.preventDefault()
    const formData = new FormData(form)
    const plant = Object.fromEntries(formData)
    plant.price = Number(plant.price)
    plant.quantity = Number(plant.quantity)
    for (let name in plant) {
        let input = document.querySelector(`[name=${name}]`)
        if (REGEX[name].test(plant[name])) {
            validlist.push(true)
            input.style.outline = '2px solid green'
        }
        else{
            validlist.push(false)
            input.style.outline = '2px solid red'
        }
    }
    return plant
    
}

form.addEventListener('submit', (e) => {
    let bln_list = []
    verefaitform(e,bln_list)
    if (!bln_list.includes(false)) {
        console.log(true)
        plantsdata.unshift(verefaitform(e,bln_list))
        //call function of print the data
        localStorage.setItem('plants',JSON.stringify(plantsdata))
        printalldata(JSON.parse(localStorage.getItem('plants')))
        form.reset()
    }
    bln_list = []  

});
//=========================================================================
//remove===================================================================
