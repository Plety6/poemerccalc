import {

    FireResistanceData,

    getResistanceAuraValue

} from "../data/AuraData";




export interface EnmityInput {


    baseFireResistance:number;


    auraEnabled:boolean;


    auraLevel:number;


    auraEffect:number;


    reducedFireResistance:number;


    maxFireResistance:number;


}




export interface EnmityResult {


    finalFireResistance:number;


    firePenetration:number;


    overcappedFireResistance:number;


}




export function calculateEnmity(

    input:EnmityInput

):EnmityResult {



let fireResistance =

input.baseFireResistance;





// ============================
// FIRE RESISTANCE AURA
// ============================


if(input.auraEnabled){


const aura =

getResistanceAuraValue(

FireResistanceData,

input.auraLevel

);



fireResistance +=

aura.fireResistance *

(

1 +

input.auraEffect / 100

);


}






// ============================
// ENMITY REDUCED FIRE RES
// ============================


fireResistance *=

(

1 -

input.reducedFireResistance / 100

);






// ============================
// PENETRATION
// ============================


const overcap =

fireResistance -

input.maxFireResistance;



const penetration =

Math.max(

0,

Math.min(

overcap,

200

)

);






return {


finalFireResistance:fireResistance,


overcappedFireResistance:

Math.max(0,overcap),


firePenetration:penetration



};



}