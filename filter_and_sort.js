import {plantCategoryOption,LS_KEY,printAllData} from './main.js'
//input of sort
let sortOptionsInputs = document.querySelector('.sort-options')
let formOFSearch = document.querySelector('#seach-form')
let inputSearch = formOFSearch.querySelector('input') 
let localData = JSON.parse(localStorage.getItem(LS_KEY))
//filter by category===============================================
function categoryFilter(category) {
    printAllData(localData.filter(plant => plant.category == category))
    if (category == 'Choose...') {
        printAllData(localData)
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
             printAllData(localData.sort((a, b) => a.name.localeCompare(b.name)))

            break;
        case 'Z-A':
            printAllData(localData.sort((a, b) => b.name.localeCompare(a.name)))
            break;
        case 'Ascending price':
             printAllData(localData.sort((a,b) => a.price - b.price))

            break;
        case 'Descending price':
             localData = localData.sort((a,b) => b.price - a.price)
             printAllData(localData)

            break;
        case 'Ascending quantity':
            localData = localData.sort((a,b) => a.quantity - b.quantity)
            printAllData(localData)
            break;
        case 'Descending quantity':
            localData = localData.sort((a,b) => a.quantity - b.quantity)
            printAllData(localData)
            break;
        default:
            printAllData(localData)
            break;
    }
}
//input elm select of sort 
sortOptionsInputs.addEventListener('click',(e)=>{
    sortCards(e.target.value)
})
//search bar=========================================================
function searchFilter(inputsearch) {
    if (inputsearch.length > 1) {
        printAllData(localData.filter(plant => plant.name.includes(inputsearch)))
    }
    else{
        printAllData(localData) 
    }
    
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