import {

    AngerData,

    WrathData,

    HasteData,

    getAuraValue

} from "../data/AuraData";




export interface AuraInput {


    auraEffect:number;


    angerLevel:number;


    wrathLevel:number;


    hasteLevel:number;


}





export interface AuraResult {


    angerFire:number;


    wrathLightning:number;


    hasteSpeed:number;


}





export function calculateAuras(

    input:AuraInput

):AuraResult {



    const anger =

        getAuraValue(

            AngerData,

            input.angerLevel

        );





    const wrath =

        getAuraValue(

            WrathData,

            input.wrathLevel

        );





    const haste =

        getAuraValue(

            HasteData,

            input.hasteLevel

        );






    const auraMultiplier =


        1

        +

        input.auraEffect / 100;






    const angerBase =


        (

            anger.minDamage

            +

            anger.maxDamage

        )

        /

        2;







    const wrathBase =


        (

            wrath.minDamage

            +

            wrath.maxDamage

        )

        /

        2;








    return {


        angerFire:


            angerBase

            *

            auraMultiplier,




        wrathLightning:


            wrathBase

            *

            auraMultiplier,




        hasteSpeed:


            haste.attackSpeed

            *

            auraMultiplier



    };


}