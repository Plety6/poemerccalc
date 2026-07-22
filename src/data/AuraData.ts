export interface AuraLevelData {

    level:number;

    minDamage:number;

    maxDamage:number;

    attackSpeed:number;

}




export const AngerData:AuraLevelData[] = [
    {level:0,minDamage:0,maxDamage:0,attackSpeed:0},
    {level:1,minDamage:16,maxDamage:23,attackSpeed:0},
    {level:2,minDamage:19,maxDamage:27,attackSpeed:0},
    {level:3,minDamage:22,maxDamage:31,attackSpeed:0},
    {level:4,minDamage:25,maxDamage:36,attackSpeed:0},
    {level:5,minDamage:29,maxDamage:41,attackSpeed:0},

    {level:6,minDamage:33,maxDamage:47,attackSpeed:0},
    {level:7,minDamage:37,maxDamage:53,attackSpeed:0},
    {level:8,minDamage:42,maxDamage:60,attackSpeed:0},
    {level:9,minDamage:48,maxDamage:68,attackSpeed:0},
    {level:10,minDamage:52,maxDamage:74,attackSpeed:0},

    {level:11,minDamage:56,maxDamage:80,attackSpeed:0},
    {level:12,minDamage:60,maxDamage:86,attackSpeed:0},
    {level:13,minDamage:65,maxDamage:93,attackSpeed:0},
    {level:14,minDamage:70,maxDamage:100,attackSpeed:0},
    {level:15,minDamage:76,maxDamage:108,attackSpeed:0},

    {level:16,minDamage:82,maxDamage:116,attackSpeed:0},
    {level:17,minDamage:88,maxDamage:125,attackSpeed:0},
    {level:18,minDamage:94,maxDamage:135,attackSpeed:0},
    {level:19,minDamage:101,maxDamage:145,attackSpeed:0},
    {level:20,minDamage:109,maxDamage:155,attackSpeed:0},

    {level:21,minDamage:117,maxDamage:167,attackSpeed:0},

];





export const WrathData:AuraLevelData[] = [
    {level:0,minDamage:0,maxDamage:0,attackSpeed:0},
    {level:1,minDamage:2,maxDamage:37,attackSpeed:0},
    {level:2,minDamage:3,maxDamage:43,attackSpeed:0},
    {level:3,minDamage:3,maxDamage:50,attackSpeed:0},
    {level:4,minDamage:4,maxDamage:57,attackSpeed:0},
    {level:5,minDamage:4,maxDamage:66,attackSpeed:0},

    {level:6,minDamage:5,maxDamage:75,attackSpeed:0},
    {level:7,minDamage:5,maxDamage:85,attackSpeed:0},
    {level:8,minDamage:6,maxDamage:97,attackSpeed:0},
    {level:9,minDamage:7,maxDamage:109,attackSpeed:0},
    {level:10,minDamage:7,maxDamage:118,attackSpeed:0},

    {level:11,minDamage:8,maxDamage:128,attackSpeed:0},
    {level:12,minDamage:9,maxDamage:138,attackSpeed:0},
    {level:13,minDamage:9,maxDamage:149,attackSpeed:0},
    {level:14,minDamage:10,maxDamage:161,attackSpeed:0},
    {level:15,minDamage:11,maxDamage:173,attackSpeed:0},

    {level:16,minDamage:12,maxDamage:186,attackSpeed:0},
    {level:17,minDamage:13,maxDamage:200,attackSpeed:0},
    {level:18,minDamage:13,maxDamage:215,attackSpeed:0},
    {level:19,minDamage:14,maxDamage:231,attackSpeed:0},
    {level:20,minDamage:16,maxDamage:248,attackSpeed:0},

    {level:21,minDamage:17,maxDamage:267,attackSpeed:0},

];





export const HasteData:AuraLevelData[] = [
    {level:0,minDamage:0,maxDamage:0,attackSpeed:0},
    {level:1,minDamage:0,maxDamage:0,attackSpeed:15},
    {level:2,minDamage:0,maxDamage:0,attackSpeed:15},
    {level:3,minDamage:0,maxDamage:0,attackSpeed:16},
    {level:4,minDamage:0,maxDamage:0,attackSpeed:16},
    {level:5,minDamage:0,maxDamage:0,attackSpeed:17},

    {level:6,minDamage:0,maxDamage:0,attackSpeed:17},
    {level:7,minDamage:0,maxDamage:0,attackSpeed:18},
    {level:8,minDamage:0,maxDamage:0,attackSpeed:18},
    {level:9,minDamage:0,maxDamage:0,attackSpeed:19},
    {level:10,minDamage:0,maxDamage:0,attackSpeed:19},

    {level:11,minDamage:0,maxDamage:0,attackSpeed:20},
    {level:12,minDamage:0,maxDamage:0,attackSpeed:20},
    {level:13,minDamage:0,maxDamage:0,attackSpeed:21},
    {level:14,minDamage:0,maxDamage:0,attackSpeed:21},
    {level:15,minDamage:0,maxDamage:0,attackSpeed:22},

    {level:16,minDamage:0,maxDamage:0,attackSpeed:22},
    {level:17,minDamage:0,maxDamage:0,attackSpeed:23},
    {level:18,minDamage:0,maxDamage:0,attackSpeed:23},
    {level:19,minDamage:0,maxDamage:0,attackSpeed:24},
    {level:20,minDamage:0,maxDamage:0,attackSpeed:24},

    {level:21,minDamage:0,maxDamage:0,attackSpeed:25},

];




export function getAuraValue(

    data:AuraLevelData[],

    level:number

):AuraLevelData {


    const result = data.find(

        item => item.level === level

    );


    return result ?? data[0];

}





// ============================
// FIRE RESISTANCE AURA
// ============================


export interface ResistanceAuraLevelData {

    level:number;

    fireResistance:number;

}





export const FireResistanceData:ResistanceAuraLevelData[] = [

    {
        level:0,

        fireResistance:0
    },


    {
        level:21,

        fireResistance:76
    }

];





export function getResistanceAuraValue(

    data:ResistanceAuraLevelData[],

    level:number

):ResistanceAuraLevelData {


    const result = data.find(

        item => item.level === level

    );


    return result ?? data[0];

}