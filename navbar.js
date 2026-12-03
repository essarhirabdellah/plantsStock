let navBarElm = document.querySelector('.navbar-nav')
let navHomeLi = document.querySelector('#home')
let navKpiLi = document.querySelector('#kpi')
let navWeatherLi = document.querySelector('#weather-btn')
navHomeLi.dataset.id = "home-section"
navWeatherLi.dataset.id = "weather-global-section"
navKpiLi.dataset.id = "kpi-stock"

let sectionHome = document.querySelector('#home-section')
let sectionWeather = document.querySelector('#weather-section')
let sectionKpi = document.querySelector('#kpi-stock')
let allLi = [navHomeLi,navWeatherLi,navKpiLi]
for(let li of allLi){
    li.addEventListener('click',()=>{
        allLi.forEach(li => {
            let liSEction = document.querySelector(`#${li.dataset.id}`)
            liSEction.classList.add('d-none')
            li.classList.remove('active')

        })
        li.classList.add('active')
        let liSEction = document.querySelector(`#${li.dataset.id}`)
        liSEction.classList.remove('d-none')
    })
}


