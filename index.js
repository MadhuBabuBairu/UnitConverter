const conversionRates = {
    meterTofeet : 3.281,
    kilogramTopound : 2.204,
    literTogallon : 0.264
}

const inputEl = document.getElementById("input-el")
const meterFeetEl = document.getElementById("meter-feet-id")
const literGallonsEl = document.getElementById("liter-gallons-id")
const kiloPoundEl = document.getElementById("kilo-pound-id")
const convertBtnEl = document.getElementById("convert-btn")
/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

convertBtnEl.addEventListener("click",function(){
    const inputValue = inputEl.value
    const resultfeet = (inputValue * conversionRates.meterTofeet).toFixed(2)
    const resultmeter = (inputValue / conversionRates.meterTofeet).toFixed(2)
    const resultgallon = (inputValue * conversionRates.literTogallon).toFixed(2)
    const resultliter = (inputValue / conversionRates.literTogallon).toFixed(2)
    const resultpound = (inputValue / conversionRates.kilogramTopound).toFixed(2)
    const resultkilogram = (inputValue * conversionRates.kilogramTopound).toFixed(2)
    
    meterFeetEl.innerHTML = `<p> ${inputValue} meters = ${resultfeet} feet 
                               | ${inputValue} feet = ${resultmeter} meters
                             </p>`
                             
    literGallonsEl.innerHTML = `<p> ${inputValue} liters = ${resultgallon} gallons 
                               | ${inputValue} gallons = ${resultliter} liters
                             </p>`
                             
    kiloPoundEl.innerHTML = `<p> ${inputValue} kilos = ${resultpound} pounds 
                               | ${inputValue} pounds = ${resultkilogram} kilos
                             </p>`
})