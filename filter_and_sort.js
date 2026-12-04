import {plantCategoryOption,LS_KEY,printAllData} from './main.js'
//input of sort
let sortOptionsInputs = document.querySelector('.sort-options')
let formOFSearch = document.querySelector('#seach-form')
let inputSearch = formOFSearch.querySelector('input') 
//filter by category===============================================
function categoryFilter(category) {
    printAllData(JSON.parse(localStorage.getItem(LS_KEY)).filter(plant => plant.category == category))
    if (category == 'Choose...') {
        printAllData(JSON.parse(localStorage.getItem(LS_KEY)))
    }
}
//input elm select of category option
plantCategoryOption.addEventListener('click',(e)=>{
    categoryFilter(e.target.value)
})
//sort filter========================================================
function sortCards(sortoption) {
    switch (sortoption) {
        case 'A-Z':
             printAllData(JSON.parse(localStorage.getItem(LS_KEY)).sort((a, b) => a.name.localeCompare(b.name)))

            break;
        case 'Z-A':
            printAllData(JSON.parse(localStorage.getItem(LS_KEY)).sort((a, b) => b.name.localeCompare(a.name)))
            break;
        case 'Ascending price':
             printAllData(JSON.parse(localStorage.getItem(LS_KEY)).sort((a,b) => a.price - b.price))

            break;
        case 'Descending price':
             printAllData(JSON.parse(localStorage.getItem(LS_KEY)).sort((a,b) => b.price - a.price))

            break;
        case 'Ascending quantity':
            printAllData(JSON.parse(localStorage.getItem(LS_KEY)).sort((a,b) => a.quantity - b.quantity))
            break;
        case 'Descending quantity':
            printAllData(JSON.parse(localStorage.getItem(LS_KEY)).sort((a,b) => a.quantity - b.quantity))
            break;
        default:
            printAllData(JSON.parse(localStorage.getItem(LS_KEY)))
            break;
    }
}
//input elm select of sort 
sortOptionsInputs.addEventListener('click',(e)=>{
    sortCards(e.target.value)
})
//search bar=========================================================
function searchFilter(inputsearch) {
    printAllData(JSON.parse(localStorage.getItem(LS_KEY)).filter(plant => plant.name.includes(inputsearch)))
}
formOFSearch.addEventListener('input',(e)=>{
    e.preventDefault()
    searchFilter(inputSearch.value)
})
// ///////////////////////////////////////////trying
// let filterobj = {
//     item:'',
//     search: '',
//     category: '',
//     sort:'',
//     searching: function () {
//         this.search
//     },
//     category:function () {
//         this
//     }

// }