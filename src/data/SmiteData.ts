export interface SmiteLevelData {

    level:number;

    minLightning:number;

    maxLightning:number;

}



export const SmiteData:SmiteLevelData[] = [


    {
        level:1,
        minLightning:0,
        maxLightning:0
    },


    {
        level:21,
        minLightning:17,
        maxLightning:267
    },


    {
        level:30,
        minLightning:25,
        maxLightning:479
    }


];





export function getSmiteValue(

    level:number

):number {


    const result =

        SmiteData

        .filter(

            item => item.level <= level

        )

        .sort(

            (a,b)=>b.level-a.level

        )[0];



    if(!result)

        return 0;



    return (

        result.minLightning

        +

        result.maxLightning

    )

    /

    2;


}