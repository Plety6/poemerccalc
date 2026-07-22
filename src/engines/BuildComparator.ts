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

        hatredLevel:number;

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

        gemLevels:0

    });



    const auraMine =
    calculateStormblast({

        mineLevel:
        input.auraBuild.mineLevel,

        auraEffect:
        input.auraBuild.auraEffect,

        gemLevels:0

    });



    const flame =
    calculateFlameLink({

        life:
        input.flameBuild.life,

        flameLinkLevel:
        input.flameBuild.flameLinkLevel,

        gemLevels:0,

        linkBuffEffect:
        input.flameBuild.linkBuffEffect,

        lightRadius:
        input.flameBuild.lightRadius

    });



    const flameSmite =
    calculateSmite({

        smiteLevel:
        input.flameBuild.smiteLevel,

        auraEffect:
        input.flameBuild.auraEffect,

        gemLevels:0

    });



    const flameMine =
    calculateStormblast({

        mineLevel:
        input.flameBuild.mineLevel,

        auraEffect:
        input.flameBuild.auraEffect,

        gemLevels:0

    });



    const auraTotal =
    aura.totalAuraValue
    +
    auraSmite.totalSmiteValue
    +
    auraMine.totalTakenDamage;



    const flameTotal =
        flame.totalAddedFire
        +
        flameSmite.totalSmiteValue
        +
        flameMine.totalTakenDamage;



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