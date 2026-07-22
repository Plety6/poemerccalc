export interface CarryDamageInput {

    baseDamage:number;


    addedFire:number;

    addedLightning:number;

    addedCold:number;


    attackSpeed:number;

    damageMultiplier:number;

}



export interface CarryDamageResult {

    averageHit:number;

    attacksPerSecond:number;

    totalDps:number;

}



export function calculateCarryDamage(

    input:CarryDamageInput

):CarryDamageResult {



    const averageHit =


        (

            input.baseDamage

            +

            input.addedFire

            +

            input.addedLightning

            +

            input.addedCold

        )

        *

        input.damageMultiplier;




    const attacksPerSecond =

        input.attackSpeed;




    const totalDps =

        averageHit

        *

        attacksPerSecond;




    return {


        averageHit,


        attacksPerSecond,


        totalDps


    };


}