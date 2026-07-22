export interface StormblastLevelData {


    level:number;


    damageTaken:number;


}




export const StormblastData:StormblastLevelData[] = [


    {
        level:1,
        damageTaken:0.05
    },


    {
        level:5,
        damageTaken:0.10
    },


    {
        level:10,
        damageTaken:0.15
    },


    {
        level:15,
        damageTaken:0.20
    },


    {
        level:20,
        damageTaken:0.25
    },


    {
        level:21,
        damageTaken:0.26
    },


    {
        level:30,
        damageTaken:0.35
    }


];





export function getStormblastValue(

    level:number

):number {



    const result =

        StormblastData

        .filter(

            item => item.level <= level

        )

        .sort(

            (a,b)=>b.level-a.level

        )[0];



    return result

        ?

        result.damageTaken

        :

        StormblastData[0].damageTaken;


}