export interface SkillDamageInput {


    baseDamage:number;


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



    const baseDamage =

        input.baseDamage;



    const hitDamage =

        baseDamage

        +

        input.addedFire

        +

        input.addedLightning

        +

        input.addedCold;




    const attacksPerSecond =

        input.attackSpeedMultiplier;




    return {


        hitDamage,


        attacksPerSecond,


        estimatedDps:

            hitDamage

            *

            attacksPerSecond


    };


}