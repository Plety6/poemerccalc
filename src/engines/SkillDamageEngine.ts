import {
    KineticBlastLevel20
} from "../data/SkillData";


export interface SkillDamageInput {


    addedFire:number;

    addedLightning:number;

    addedCold:number;

    attackSpeedMultiplier:number;


}



export interface SkillDamageResult {


    hitDamage:number;

    attacksPerSecond:number;

    estimatedDps:number;


}



export function calculateKineticBlast(

    input:SkillDamageInput

):SkillDamageResult {



    const hitDamage =

        KineticBlastLevel20.baseDamage

        +

        input.addedFire

        +

        input.addedLightning

        +

        input.addedCold;




    const attacksPerSecond =

        KineticBlastLevel20.attackSpeed

        *

        input.attackSpeedMultiplier;




    return {


        hitDamage,


        attacksPerSecond,


        estimatedDps:

            hitDamage *
            attacksPerSecond


    };


}