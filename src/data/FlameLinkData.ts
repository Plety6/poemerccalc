export interface FlameLinkLevelData {

    level:number;

    minFire:number;

    maxFire:number;

}



export const FlameLinkData:FlameLinkLevelData[] = [

    { level:1,  minFire:23,  maxFire:35 },
    { level:2,  minFire:26,  maxFire:40 },
    { level:3,  minFire:30,  maxFire:45 },
    { level:4,  minFire:33,  maxFire:50 },
    { level:5,  minFire:38,  maxFire:56 },

    { level:6,  minFire:42,  maxFire:63 },
    { level:7,  minFire:47,  maxFire:71 },
    { level:8,  minFire:53,  maxFire:79 },
    { level:9,  minFire:59,  maxFire:88 },
    { level:10, minFire:66,  maxFire:99 },

    { level:11, minFire:73,  maxFire:110 },
    { level:12, minFire:82,  maxFire:122 },
    { level:13, minFire:91,  maxFire:136 },
    { level:14, minFire:101, maxFire:151 },
    { level:15, minFire:112, maxFire:168 },

    { level:16, minFire:124, maxFire:187 },
    { level:17, minFire:138, maxFire:207 },
    { level:18, minFire:153, maxFire:229 },
    { level:19, minFire:161, maxFire:241 },
    { level:20, minFire:169, maxFire:254 },

    { level:21, minFire:187, maxFire:281 },
    { level:22, minFire:207, maxFire:310 },
    { level:23, minFire:229, maxFire:343 },
    { level:24, minFire:253, maxFire:379 },
    { level:25, minFire:279, maxFire:419 },

    { level:26, minFire:308, maxFire:462 },
    { level:27, minFire:340, maxFire:510 },
    { level:28, minFire:375, maxFire:562 },
    { level:29, minFire:413, maxFire:619 },
    { level:30, minFire:455, maxFire:682 },

    { level:31, minFire:477, maxFire:716 },
    { level:32, minFire:501, maxFire:751 },
    { level:33, minFire:525, maxFire:788 },
    { level:34, minFire:551, maxFire:827 },
    { level:35, minFire:578, maxFire:867 },

    { level:36, minFire:606, maxFire:910 },
    { level:37, minFire:636, maxFire:954 },
    { level:38, minFire:667, maxFire:1000 },
    { level:39, minFire:699, maxFire:1049 },
    { level:40, minFire:733, maxFire:1100 }

];





export function getFlameLinkData(

    level:number

):FlameLinkLevelData {


    const data = FlameLinkData.find(

        item => item.level === level

    );


    return data ?? FlameLinkData[0];

}