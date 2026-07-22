import {
    calculateAuras
} from "./AuraEngine";


import {
    calculateFlameLink
} from "./FlameLinkEngine";


import {
    calculateSmite
} from "./SmiteEngine";


import {
    calculateStormblast
} from "./StormblastEngine";



export interface BuildComparisonInput {


    auraBuild: {

        auraEffect:number;

        angerLevel:number;

        wrathLevel:number;        

        hasteLevel:number;        

        smiteLevel:number;

        mineLevel:number;

    };


    flameBuild: {

        life:number;

        flameLinkLevel:number;

        linkBuffEffect:number;

        lightRadius:number;

        auraEffect:number;

        smiteLevel:number;

        mineLevel:number;

    };

}



export function compareBuilds(
    input:BuildComparisonInput
){


    const aura =
    calculateAuras(
        input.auraBuild
    );


    const auraSmite =
    calculateSmite({

        smiteLevel:
        input.auraBuild.smiteLevel,

        auraEffect:
        input.auraBuild.auraEffect,    

    });



    const auraMine =
    calculateStormblast({

        mineLevel:
        input.auraBuild.mineLevel,

        auraEffect:
        input.auraBuild.auraEffect,    

    });



    const flame =
    calculateFlameLink({

        life:
        input.flameBuild.life,

        flameLinkLevel:
        input.flameBuild.flameLinkLevel,       

        linkBuffEffect:
        input.flameBuild.linkBuffEffect,      

    });



    const flameSmite =
    calculateSmite({

        smiteLevel:
        input.flameBuild.smiteLevel,

        auraEffect:
        input.flameBuild.auraEffect,

    });



    const flameMine =
    calculateStormblast({

        mineLevel:
        input.flameBuild.mineLevel,

        auraEffect:
        input.flameBuild.auraEffect,  

    });



   const auraTotal =

    (

        aura.angerFire

        +

        aura.wrathLightning

        +

        auraSmite.scaledLightning

    )

    *

    auraMine.takenMultiplier;

const flameTotal =

    (
        flame.totalAddedFire

        +

        flameSmite.scaledLightning
    )

    *

    flameMine.takenMultiplier;


    return {


        auraTotal,

        flameTotal,


        winner:
        auraTotal > flameTotal
        ?
        "Aura Build"
        :
        "Flame Link Build"


    };


}