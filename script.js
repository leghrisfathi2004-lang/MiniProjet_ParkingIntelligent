//buttons----------------------------------
let reserve = document.getElementById("reserve_btn")
let switch_list = document.getElementById("switch_btn")
let save = document.getElementById("save_btn")
let cancel = document.getElementById("cancel_btn")

//variables--------------------------------
let spotsAv = document.getElementById("spots_av")
let spotsOc = document.getElementById("spots_oc")
let col = document.getElementById("switch_col") 
//if tab is list = col is entry time, tab is history = col is exit time


//input------------------------------------

//autres------------------------------------
let modal = document.getElementById("modal")
let table = document.getElementById("table")

//localstorage initialization--------------------------------
if (!localStorage.getItem('')) {
    localStorage.setItem('', JSON.stringify([]));
}

if (!localStorage.getItem('idcount')) {
    localStorage.setItem('idcount', '0');
}
if (!localStorage.getItem('history')) {
    localStorage.setItem('history', JSON.stringify([]));
}

let idcount = Number(localStorage.getItem('idcount'));



//fonctions------------------------------------

reserve.onclick = () => {
    modal.classList.toggle("hidden");
    document.getElementById("input_matricule").value
    
}