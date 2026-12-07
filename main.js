import { fetchFile } from './datamagment.js'
import { stockKpi } from './kpi.js'
//html elements============================================
let elmBodyCards = document.querySelector('#show-cards')
let elmBodyNotFound = document.querySelector('#notfoundcard')
//category options
export let plantCategoryOption = document.querySelector('.myplantcategory')
let elmModul = document.querySelector("#add")
// form for add formObjplant
const form = document.getElementById('plantForm');
//=========================================================
//creat card for a formObjplant
function createCard(element, formObjplant) {
    // Main card
    let card = document.createElement('div');
    card.classList.add('card');
    card.style.width = '18rem';

    // Image
    let image = document.createElement('img');
    image.src = formObjplant.image;
    image.classList.add('card-img-top');

    // Card body (title + scientific keyFormObj)
    let cardBody = document.createElement('div');
    cardBody.classList.add('card-body');

    let title = document.createElement('h4');
    title.classList.add('card-title');
    title.textContent = formObjplant.keyFormObj;

    let scientificName = document.createElement('p');
    scientificName.classList.add('card-text');
    scientificName.textContent = formObjplant.scientificName;

    cardBody.append(title, scientificName);

    // Info list
    let ulInfo = document.createElement('ul');
    ulInfo.classList.add('list-group', 'list-group-flush');

    let liCategory = document.createElement('li');
    liCategory.classList.add('list-group-item');
    liCategory.textContent = `category :${formObjplant.category}`;

    let liQuantity = document.createElement('li');
    liQuantity.classList.add('list-group-item');
    liQuantity.textContent = `quantity :${formObjplant.quantity}`;

    let liPrice = document.createElement('li');
    liPrice.classList.add('list-group-item');
    liPrice.textContent = `price :${formObjplant.price} DH`;

    ulInfo.append(liCategory, liQuantity, liPrice);

    // Footer with buttons
    let footer = document.createElement('div');
    footer.classList.add('card-body', 'flex-row', 'gap-4');

    let buttonEdit = document.createElement('button');
    buttonEdit.type = 'button';
    buttonEdit.classList.add('edit', 'btn-outline', 'theme-success');
    buttonEdit.textContent = 'edit';
    buttonEdit.dataset.id = formObjplant.id

    let buttonRemove = document.createElement('button');
    buttonRemove.type = 'button';
    buttonRemove.classList.add('remove', 'btn-subtle', 'theme-danger');
    buttonRemove.textContent = 'remove';
    buttonRemove.dataset.id = formObjplant.id

    footer.append(buttonEdit, buttonRemove);

    // Warning if low stock
    if (formObjplant.quantity < 5) {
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
export function printAllData(plantsData) {
    elmBodyNotFound.classList.add('d-none')
    elmBodyCards.textContent = ""
    for (let formObjplant of plantsData) {
        createCard(elmBodyCards, formObjplant)
    }
    if (elmBodyCards.textContent == "") {
        elmBodyNotFound.classList.remove('d-none')
    }
}
//varibal for all fetched data
let plantsDataStock
//local storge key
export const LS_KEY = "datakeystorgedata"
//git my data
async function getData() {
    try {
        let plantsFromdata = await fetchFile()
        //get array of plantsData from json obj
        plantsDataStock = plantsFromdata.plants
        console.log(plantsDataStock)

        //save the varble in localstorge
        if (!LS_KEY in localStorage) {
            localStorage.setItem(LS_KEY, JSON.stringify(plantsDataStock))
        }

    }
    catch (eroor) {
         Swal.fire({
  icon: "error",
  title: error,
  text: "Something went wrong!",
});
    }
}
getData()
//call function of print the data
printAllData(JSON.parse(localStorage.getItem(LS_KEY)))
//====== verifaction ================================================
//regexp obj

const REGEX = {
    // Name: 2-50 chars, letters, spaces, accents, apostrophe, hyphen
    name: /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/,

    // Scientific keyFormObj: same as keyFormObj but optional
    scientificName: /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/,
    // Category: must be one of the allowed values
    category: /^(Plante d'intérieur|Aromatique|Arbre fruitier|Succulente|Plante ornementale)$/,

    // Price: positive number, up to 2 decimals (ex: 15, 15.5, 15.50)
    price: /^\d+$/,

    // Quantity: whole positive number (0 or more)
    quantity: /^\d+$/,

    // Image URL: valid http/https URL
    image: /^https?:\/\/.+\..+$/,


};
function verefaitform(e, validList) {
    e.preventDefault()
    //creat form fragment from FoemData class
    const formData = new FormData(form)
    const formObjplant = Object.fromEntries(formData)
    formObjplant.price = Number(formObjplant.price)
    formObjplant.quantity = Number(formObjplant.quantity)
    console.log(formObjplant)
    for (let keyFormObj in formObjplant) {
        let input = document.querySelector(`[name=${keyFormObj}]`)
        if (REGEX[keyFormObj].test(formObjplant[keyFormObj])) {
            validList.push(true)
            input.style.outline = '2px solid green'
        }
        else {
            validList.push(false)
            input.style.outline = '2px solid red'
        }
    }
    formObjplant.id = Date.now()
    return formObjplant

}
//get inputs from the form and add value of find 
let inputOfForm = form.querySelectorAll('input')
form.addEventListener('submit', (e) => {
    let blnList = []
    verefaitform(e, blnList)
    if (!e.target.classList.contains('edit')) {
        console.log('add part')
        if (!blnList.includes(false)) {
            plantsDataStock.unshift(verefaitform(e, blnList))
            //call function of print the data
            localStorage.setItem(LS_KEY, JSON.stringify(plantsDataStock))
            printAllData(JSON.parse(localStorage.getItem(LS_KEY)))
            Swal.fire({
                title: "Done",
                icon: "success",
                draggable: true
            });
            form.reset()
        }
    }
    else {
        if (!blnList.includes(false)) {
            console.log('edit part')
            inputOfForm.forEach(input => input.disabled = false)
            plantsDataStock[indexedit] = verefaitform(e, blnList)
            localStorage.setItem(LS_KEY, JSON.stringify(plantsDataStock))
            printAllData(JSON.parse(localStorage.getItem(LS_KEY)))
            form.classList.remove("edit")
            Swal.fire({
                title: "Done",
                icon: "success",
                draggable: true
            });
            form.reset()
        }
    }
    blnList = []
    stockKpi(JSON.parse(localStorage.getItem(LS_KEY)))

});
//=========================================================================
//remove===================================================================
function remove_card(e) {
    let indexRemove = plantsDataStock.findIndex(formObjplant => formObjplant.id == e.target.dataset.id)
    plantsDataStock.splice(indexRemove, 1)
    localStorage.setItem(LS_KEY, JSON.stringify(plantsDataStock))
    printAllData(JSON.parse(localStorage.getItem(LS_KEY)))
    Swal.fire({
        title: "Done",
        icon: "success",
        draggable: true
    });
    stockKpi(JSON.parse(localStorage.getItem(LS_KEY)))

}
//edit+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
let indexedit
let arrayDisbleInputs = ['name', 'scientificName', 'image']
function editCard(e) {
    form.classList.add("edit")
    console.log('creating')
    let etmeditfind = JSON.parse(localStorage.getItem(LS_KEY)).find(plant => plant.id == e.target.dataset.id)
    indexedit = JSON.parse(localStorage.getItem(LS_KEY)).findIndex(plant => plant.id == e.target.dataset.id)
    console.log(e.target.dataset.id)
    console.log(etmeditfind)
    for (let input of inputOfForm) {
        console.log(input)
        for (let item in etmeditfind) {
            if (input.name == item) {
                input.value = etmeditfind[item]
                console.log(etmeditfind[item])
                if (arrayDisbleInputs.includes(input.name)) {
                    input.disabled = true
                }
            }
        }
    }
    //open the modul 
    elmModul.click()

}
//========================================================================
//click in the doc
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove')) {
        remove_card(e)

    }
    else if (e.target.classList.contains('edit')) {
        editCard(e)
        console.log('edit')
    }
})
