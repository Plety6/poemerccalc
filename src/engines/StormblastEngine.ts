import {

    getStormblastValue

} from "../data/StormblastData";




export interface StormblastInput {


    mineLevel:number;


    auraEffect:number;


}




export interface StormblastResult {


    baseTaken:number;


    scaledTaken:number;


    takenMultiplier:number;


}




export function calculateStormblast(

    input:StormblastInput

):StormblastResult {



    const baseTaken =

        getStormblastValue(

            input.mineLevel

        );





    const scaledTaken =


        baseTaken

        *

        (

            1

            +

            input.auraEffect / 100

        );





    const takenMultiplier =


        1

        +

        scaledTaken;





    return {


        baseTaken,


        scaledTaken,


        takenMultiplier


    };


}