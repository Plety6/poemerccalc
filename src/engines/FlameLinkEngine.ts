import {

    getFlameLinkData

} from "../data/FlameLinkData";




export interface FlameLinkInput {


    life:number;


    flameLinkLevel:number;


    linkBuffEffect:number;


}




export interface FlameLinkResult {


    flatFire:number;


    lifeFire:number;


    baseFire:number;


    effectMultiplier:number;


    totalAddedFire:number;


}





export function calculateFlameLink(

    input:FlameLinkInput

):FlameLinkResult {



    const data =


        getFlameLinkData(

            input.flameLinkLevel

        );






    const flatFire =


        (

            data.minFire

            +

            data.maxFire

        )

        /

        2;






    // Flame Link:
    // 5% maximum life jako flat fire

    const lifeFire =


        input.life

        *

        0.05;






    const baseFire =


        flatFire

        +

        lifeFire;






    const effectMultiplier =


        1

        +

        (

            input.linkBuffEffect

            /

            100

        );






    const totalAddedFire =


        baseFire

        *

        effectMultiplier;






    return {


        flatFire,


        lifeFire,


        baseFire,


        effectMultiplier,


        totalAddedFire


    };


}