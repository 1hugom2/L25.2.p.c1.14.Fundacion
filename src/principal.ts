import Cl_Donante from "./Cl_Donante";
import Cl_Fundacion from "./Cl_Fundacion";

let Fundacion = new Cl_Fundacion();

const Sofia = new Cl_Donante("Sofia", 80, 10);
const Mateo = new Cl_Donante("Mateo", 600, 0);
const Elena = new Cl_Donante("Elena", 0, 50);
const David = new Cl_Donante("David", 100, 20);

Fundacion.procesarDonantes(Sofia);
Fundacion.procesarDonantes(Mateo);
Fundacion.procesarDonantes(Elena);
Fundacion.procesarDonantes(David);

console.log("Sofia aporta " + Sofia.aporteDolaresTotal() + "$" +  Sofia.aporteBolivaresTotal() + " Bs.");
console.log("Mateo aporta " + Mateo.aporteDolaresTotal() + "$" + "(" + Mateo.aporteBolivaresTotal() + ") Bs.");
console.log("Elena aporta " + Elena.aporteDolaresTotal() + "$" + "(" + Elena.aporteBolivaresTotal() + ") Bs.");
console.log("David aporta " + David.aporteDolaresTotal() + "$" + "(" + David.aporteBolivaresTotal() + ") Bs.");
console.log("En total se recaudaron " + Fundacion.totalDolares() + "$" + "(Fundacion.totalBolivares()Bs.)");
console.log("El mejor donador fue:  " + Fundacion.donanteMayor());

let salida: HTMLElement | null=document.getElementById("salida");
if(salida){
    salida.innerHTML=

    `Sofia aporta $${Sofia.aporteDolaresTotal()}  (${Sofia.aporteBolivaresTotal()}Bs.)<br>` +
            `Mateo aporta $${Mateo.aporteDolaresTotal()}  (${Mateo.aporteBolivaresTotal()}$ Bs.)<br>` +
            `Elena aporta $${Elena.aporteDolaresTotal()}  (${Elena.aporteBolivaresTotal()}Bs.)<br>` +
            `David aporta $${David.aporteDolaresTotal()}  (${David.aporteBolivaresTotal()}Bs.)<br>` +
            `En total se recaudaron $${Fundacion.totalDolares()} (${Fundacion.totalBolivares()}Bs.)<br>` +
            `El mejor donador fue: ${Fundacion.donanteMayor()}<br>`;
}
else
    console.error("No se pudo encontrar el elemento con el id 'salida'.");