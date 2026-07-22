export interface KineticBlastData {

    level:number;

    quality:number;

    baseDamageMultiplier:number;

    explosionMultiplier:number;

    projectiles:number;

}



export const KineticBlastLevel20:KineticBlastData = {


    level:20,


    quality:0,


    /*
      Kinetic Blast je attack skill.
      Damage bude později brát
      weapon damage + added damage.

    */

    baseDamageMultiplier:1,


    /*
      Explosion část KB
      bude později samostatný
      výpočet podle počtu výbuchů.
    */

    explosionMultiplier:0.5,


    projectiles:4

};