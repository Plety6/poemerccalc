import {

    getSmiteValue

} from "../data/SmiteData";




export interface SmiteInput {


    smiteLevel:number;


    auraEffect:number;


}




export interface SmiteResult {


    baseLightning:number;


    scaledLightning:number;


}




export function calculateSmite(

    input:SmiteInput

):SmiteResult {



    const baseLightning =

        getSmiteValue(

            input.smiteLevel

        );





    const scaledLightning =


        baseLightning

        *

        (

            1

            +

            input.auraEffect / 100

        );





    return {


        baseLightning,


        scaledLightning


    };


}