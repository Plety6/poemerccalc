import { useState } from "react";

import "./App.css";


import AuraPanel from "./components/AuraPanel";
import FlameLinkPanel from "./components/FlameLinkPanel";
import ComparisonPanel from "./components/ComparisonPanel";


import {
    calculateAuras
} from "./engines/AuraEngine";


import {
    calculateFlameLink
} from "./engines/FlameLinkEngine";


import {
    calculateKineticBlast
} from "./engines/KineticBlastEngine";


import {
    calculateSmite
} from "./engines/SmiteEngine";


import {
    calculateStormblast
} from "./engines/StormblastEngine";


import {
    calculateEnmity
} from "./engines/EnmityEngine";


import {
    DemonsHorn
} from "./data/WandData";





function App(){


// =====================
// SHARED AURA EFFECT
// =====================


const [auraAuraEffect,setAuraAuraEffect] = useState(0);

const [flameAuraEffect] = useState(0);





// =====================
// ENMITY EMBRACE
// =====================


const [fireResistance,setFireResistance] = useState(75);


const [fireAuraEnabled,setFireAuraEnabled] = useState(true);


const [fireAuraEffect,setFireAuraEffect] = useState(100);


const [reducedFireResistance,setReducedFireResistance] = useState(70);






// =====================
// AURA BUILD
// =====================


const [angerLevel,setAngerLevel] = useState(21);

const [wrathLevel,setWrathLevel] = useState(21);

const [hasteLevel,setHasteLevel] = useState(21);


const [auraSmiteLevel,setAuraSmiteLevel] = useState(30);

const [auraStormblastLevel,setAuraStormblastLevel] = useState(30);





// =====================
// AURA FLAME LINK SETUP
// =====================


const [auraLife,setAuraLife] = useState(8000);

const [auraFlameLevel,setAuraFlameLevel] = useState(25);

const [auraLinkEffect,setAuraLinkEffect] = useState(200);






// =====================
// FLAME LINK BUILD
// =====================


const [life,setLife] = useState(1000);

const [flameLevel,setFlameLevel] = useState(25);

const [linkEffect,setLinkEffect] = useState(100);

const [auraEffect, setAuraEffect] = useState(0);

const [flameFireResistance,setFlameFireResistance] = useState(75);

const [flameFireAuraEnabled,setFlameFireAuraEnabled] = useState(true);

const [flameFireAuraEffect,setFlameFireAuraEffect] = useState(100);

const [flameReducedFireResistance,setFlameReducedFireResistance] = useState(70);


const [flameSmiteLevel,setFlameSmiteLevel] = useState(30);

const [flameStormblastLevel,setFlameStormblastLevel] = useState(30);






// =====================
// AURA CALC
// =====================


const auraResult = calculateAuras({

    auraEffect:auraAuraEffect,

    angerLevel,

    wrathLevel,

    hasteLevel

});





const auraSmite = calculateSmite({

    smiteLevel:auraSmiteLevel,

    auraEffect:auraAuraEffect

});





const auraStormblast = calculateStormblast({

    mineLevel:auraStormblastLevel,

    auraEffect:auraAuraEffect

});





const auraFlameLink = calculateFlameLink({

    life:auraLife,

    flameLinkLevel:auraFlameLevel,

    linkBuffEffect:auraLinkEffect

});





// =====================
// ENMITY CALC
// =====================


const enmity = calculateEnmity({

    baseFireResistance:fireResistance,

    auraEnabled:fireAuraEnabled,

    auraLevel:21,

    auraEffect:fireAuraEffect,

    reducedFireResistance,

    maxFireResistance:75

});





const auraKB = calculateKineticBlast({


    addedFire:

        DemonsHorn.addedFire

        +

        auraResult.angerFire

        +

        auraFlameLink.totalAddedFire,



    addedLightning:

        auraResult.wrathLightning

        +

        auraSmite.scaledLightning,



    hasteSpeed:

        auraResult.hasteSpeed,



    damageTaken:

        auraStormblast.takenMultiplier


});








// =====================
// FLAME LINK CALC
// =====================


const flameResult = calculateFlameLink({

    life,

    flameLinkLevel:flameLevel,

    linkBuffEffect:linkEffect

});






const flameSmite = calculateSmite({

    smiteLevel:flameSmiteLevel,

    auraEffect:flameAuraEffect

});






const flameStormblast = calculateStormblast({

    mineLevel:flameStormblastLevel,

    auraEffect:flameAuraEffect

});






const flameKB = calculateKineticBlast({


    addedFire:

        DemonsHorn.addedFire

        +

        flameResult.totalAddedFire,



    addedLightning:

        flameSmite.scaledLightning,



    hasteSpeed:0,



    damageTaken:

        flameStormblast.takenMultiplier


});







const winner =

auraKB.dps >

flameKB.dps

?

"Aura Effect Aurabot"

:

"Flame Link Aurabot";








return (

<div className="container">


<h1>
KB Carry Aurabot Calculator
</h1>




<div className="grid">





<AuraPanel


auraEffect={auraAuraEffect}

setAuraEffect={setAuraAuraEffect}



angerLevel={angerLevel}

setAngerLevel={setAngerLevel}



wrathLevel={wrathLevel}

setWrathLevel={setWrathLevel}



hasteLevel={hasteLevel}

setHasteLevel={setHasteLevel}



smiteLevel={auraSmiteLevel}

setSmiteLevel={setAuraSmiteLevel}



stormblastLevel={auraStormblastLevel}

setStormblastLevel={setAuraStormblastLevel}




// FLAME LINK

auraLife={auraLife}

setAuraLife={setAuraLife}



auraFlameLevel={auraFlameLevel}

setAuraFlameLevel={setAuraFlameLevel}



auraLinkEffect={auraLinkEffect}

setAuraLinkEffect={setAuraLinkEffect}




// =====================
// ENMITY EMBRACE
// =====================


fireResistance={fireResistance}

setFireResistance={setFireResistance}


fireAuraEnabled={fireAuraEnabled}

setFireAuraEnabled={setFireAuraEnabled}


fireAuraEffect={fireAuraEffect}

setFireAuraEffect={setFireAuraEffect}


reducedFireResistance={reducedFireResistance}

setReducedFireResistance={setReducedFireResistance}


/>


<FlameLinkPanel

auraEffect={auraEffect}
setAuraEffect={setAuraEffect}

life={life}

setLife={setLife}



flameLevel={flameLevel}

setFlameLevel={setFlameLevel}



linkEffect={linkEffect}

setLinkEffect={setLinkEffect}



smiteLevel={flameSmiteLevel}

setSmiteLevel={setFlameSmiteLevel}



stormblastLevel={flameStormblastLevel}

setStormblastLevel={setFlameStormblastLevel}




// ENMITY EMBRACE

fireResistance={flameFireResistance}

setFireResistance={setFlameFireResistance}



fireAuraEnabled={flameFireAuraEnabled}

setFireAuraEnabled={setFlameFireAuraEnabled}



fireAuraEffect={flameFireAuraEffect}

setFireAuraEffect={setFlameFireAuraEffect}



reducedFireResistance={flameReducedFireResistance}

setReducedFireResistance={setFlameReducedFireResistance}


 />


</div>






<div className="panel">

    <div className="panel">


<h2>
Enmity's Embrace
</h2>


<label>

Base Fire Resistance:

<input

type="number"

value={fireResistance}

onChange={e=>
setFireResistance(
Number(e.target.value)
)
}

/>

</label>



<label>

Resistance Aura:

<input

type="checkbox"

checked={fireAuraEnabled}

onChange={e=>
setFireAuraEnabled(
e.target.checked
)
}

/>

</label>




<label>

Fire Aura Effect:

<input

type="number"

value={fireAuraEffect}

onChange={e=>
setFireAuraEffect(
Number(e.target.value)
)
}

/>

</label>





<label>

Reduced Fire Resistance:

<input

type="number"

value={reducedFireResistance}

onChange={e=>
setReducedFireResistance(
Number(e.target.value)
)
}

/>

</label>



</div>


<h2>
Demon's Horn + Kinetic Blast
</h2>




<h3>
Aura Effect Aurabot
</h3>

<h4>
🔥 Fire Damage Sources
</h4>

<p>
Demon's Horn:
{" "}
{DemonsHorn.addedFire.toFixed(1)}
</p>

<p>
Anger:
{" "}
{auraResult.angerFire.toFixed(1)}
</p>

<p>
Flame Link:
{" "}
{auraFlameLink.totalAddedFire.toFixed(1)}
</p>

<p>
<b>
Total Added Fire:
{" "}
{(
    DemonsHorn.addedFire +
    auraResult.angerFire +
    auraFlameLink.totalAddedFire
).toFixed(1)}
</b>
</p>

<hr />

<p>
Smite Lightning:
{" "}
{auraSmite.scaledLightning.toFixed(3)}
</p>

<p>
Stormblast:
{" "}
{auraStormblast.takenMultiplier.toFixed(2)}
</p>

<p>
Hit:
{" "}
{auraKB.hitDamage.toFixed(1)}
</p>

<p>
Attack Speed:
{" "}
{auraKB.attackSpeed.toFixed(2)}
</p>

<p>
DPS:
{" "}
{auraKB.dps.toFixed(1)}
</p>

<h3>
Flame Link Aurabot
</h3>



<p>
Added Fire:
{" "}
{flameResult.totalAddedFire.toFixed(1)}
</p>


<p>
Smite Lightning:
{" "}
{flameSmite.scaledLightning.toFixed(3)}
</p>


<p>
Stormblast:
{" "}
{flameStormblast.takenMultiplier.toFixed(2)}
</p>


<p>
Hit:
{" "}
{flameKB.hitDamage.toFixed(1)}
</p>


<p>
Attack Speed:
{" "}
{flameKB.attackSpeed.toFixed(2)}
</p>


<p>
DPS:
{" "}
{flameKB.dps.toFixed(1)}
</p>





<h3>
Enmity's Embrace
</h3>


<p>
Final Fire Resistance:
{" "}
{enmity.finalFireResistance.toFixed(1)}
</p>


<p>
Overcapped Fire Resistance:
{" "}
{enmity.overcappedFireResistance.toFixed(1)}
</p>


<p>
Fire Penetration:
{" "}
{enmity.firePenetration.toFixed(1)}
</p>




</div>







<ComparisonPanel


auraTotal={auraKB.dps}

flameTotal={flameKB.dps}

winner={winner}


/>





</div>

);


}


export default App;