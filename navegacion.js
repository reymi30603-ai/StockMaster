const navbtn = document.querySelectorAll(".nav-btn")
const SectionInventario =document.getElementById("inventario") 
const SectionEstadisticas =document.getElementById("estadisticas")
const paneles = document.querySelectorAll(".panel")
const navegar =()=>{
    navbtn.forEach(function(btn){
        btn.onclick=function(){
        if(btn.dataset.section="inventario"){
            
        }
        }
    })
}
// navegar()