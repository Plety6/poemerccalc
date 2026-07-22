import {
    getFlameLinkData
} from "../data/FlameLinkData";




export interface FlameLinkInput {


    life:number;


    flameLinkLevel:number;


    // Flame Link vlastní effect
    linkBuffEffect:number;


    // Aurabot Aura Effect
    auraEffect:number;


}





export interface FlameLinkResult {


    flatFire:number;


    lifeFire:number;


    baseFire:number;


    linkEffectMultiplier:number;


    auraEffectMultiplier:number;


    totalEffectMultiplier:number;


    totalAddedFire:number;


}





export function calculateFlameLink(

    input:FlameLinkInput

):FlameLinkResult {



    const data =


        getFlameLinkData(

            input.flameLinkLevel

        );






    // průměrný fire damage z gemu

    const flatFire =


        (

            data.minFire

            +

            data.maxFire

        )

        /

        2;







    // Flame Link:
    // 5% maximum life jako added fire

    const lifeFire =


        input.life

        *

        0.05;







    const baseFire =


        flatFire

        +

        lifeFire;







    // vlastní Flame Link Effect

    const linkEffectMultiplier =


        1

        +

        (

            input.linkBuffEffect

            /

            100

        );







    // Aurabot Effect

    const auraEffectMultiplier =


        1

        +

        (

            input.auraEffect

            /

            100

        );







    // společný effect

    const totalEffectMultiplier =


        1

        +

        (

            (

                input.linkBuffEffect

                +

                input.auraEffect

            )

            /

            100

        );







    const totalAddedFire =


        baseFire

        *

        totalEffectMultiplier;







    return {


        flatFire,


        lifeFire,


        baseFire,


        linkEffectMultiplier,


        auraEffectMultiplier,


        totalEffectMultiplier,


        totalAddedFire


    };


}