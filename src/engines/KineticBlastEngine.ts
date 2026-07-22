export interface KineticBlastInput {


    addedFire:number;


    addedLightning:number;


    hasteSpeed:number;


    damageTaken:number;


}




export interface KineticBlastResult {


    hitDamage:number;


    attackSpeed:number;


    dps:number;


}




export function calculateKineticBlast(

    input:KineticBlastInput

):KineticBlastResult {



    const BASE_ATTACK_SPEED = 1.85;




    const hitDamage =


        input.addedFire

        +

        input.addedLightning;





    const attackSpeed =


        BASE_ATTACK_SPEED

        *

        (

            1

            +

            input.hasteSpeed / 100

        );





    const dps =


        hitDamage

        *

        attackSpeed

        *

        input.damageTaken;





    return {


        hitDamage,


        attackSpeed,


        dps


    };


}