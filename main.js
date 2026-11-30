import {fetchfile} from './datamagment.js'
//html elements============================================
let elmbodycards = document.querySelector('#show-cards')
let plant_category_option = document.querySelector('.myplantcategory')
//=========================================================
function printalldata(plants) {
    let list_of_category = []
    for (let plant of plants) {
        if (!list_of_category.includes(plant.category)) {
            list_of_category.push(plant.category)
            plant_category_option.insertAdjacentHTML('beforeend',`<option selected>${plant.category}</option>`)
        }
        elmbodycards.insertAdjacentHTML('beforeend',`
            <div class="card" style="width: 18rem;">
  <img src="${plant.image}" class="card-img-top" alt="...">
  <div class="card-body">
    <h4 class="card-title">${plant.name}</h4>
    <p class="card-text">${plant.scientificName}</p>
  </div>
  <ul class="list-group list-group-flush">
    <li class="list-group-item">category :${plant.category}</li>
    <li class="list-group-item">quantity :${plant.quantity}</li>
    <li class="list-group-item">price :${plant.price} DH</li>
  </ul>
  <div class="card-body flex-row gap-4 woringquantity${plant.id}">
    <button type="button" class="btn-outline theme-success">edit</button>
    <button type="button" class="btn-subtle theme-danger">remove</button>
  </div>
</div>
            
            `)
    let woringquantityelm = document.querySelector(`.woringquantity${plant.id}`)
    if (plant.quantity < 5) {
        woringquantityelm.insertAdjacentHTML('beforeend',`<br><span class="chip theme-danger">few quantity</span>`)
    }
        
    }
}
async function printCards() {
    try{
            let plantsFromdata = await fetchfile()
            //get array of plants from json obj
            let plantsdata = plantsFromdata.plants
            //save the varble in local
            localStorage.setItem('plants',JSON.stringify(plantsdata))
            //call function of print the data
            printalldata(JSON.parse(localStorage.getItem('plants')))

    }
    catch(eroor){
      console.log(eroor)
    }
}
printCards()