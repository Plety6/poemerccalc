interface AuraPanelProps {


    auraEffect:number;
    setAuraEffect:(value:number)=>void;



    angerLevel:number;
    setAngerLevel:(value:number)=>void;



    wrathLevel:number;
    setWrathLevel:(value:number)=>void;



    hasteLevel:number;
    setHasteLevel:(value:number)=>void;



    smiteLevel:number;
    setSmiteLevel:(value:number)=>void;



    stormblastLevel:number;
    setStormblastLevel:(value:number)=>void;





    // Aura Flame Link


    auraLife:number;
    setAuraLife:(value:number)=>void;



    auraFlameLevel:number;
    setAuraFlameLevel:(value:number)=>void;



    auraLinkEffect:number;
    setAuraLinkEffect:(value:number)=>void;





    // =====================
    // ENMITY EMBRACE
    // =====================


    fireResistance:number;
    setFireResistance:(value:number)=>void;



    fireAuraEnabled:boolean;
    setFireAuraEnabled:(value:boolean)=>void;



    fireAuraEffect:number;
    setFireAuraEffect:(value:number)=>void;



    reducedFireResistance:number;
    setReducedFireResistance:(value:number)=>void;



}





export default function AuraPanel({


    auraEffect,
    setAuraEffect,


    angerLevel,
    setAngerLevel,


    wrathLevel,
    setWrathLevel,


    hasteLevel,
    setHasteLevel,


    smiteLevel,
    setSmiteLevel,


    stormblastLevel,
    setStormblastLevel,



    auraLife,
    setAuraLife,


    auraFlameLevel,
    setAuraFlameLevel,


    auraLinkEffect,
    setAuraLinkEffect,



    fireResistance,
    setFireResistance,


    fireAuraEnabled,
    setFireAuraEnabled,


    fireAuraEffect,
    setFireAuraEffect,


    reducedFireResistance,
    setReducedFireResistance



}:AuraPanelProps){





return (

<div className="panel">



<h2>
Aura Effect Aurabot
</h2>





<label>

Aura Effect:

<input

type="number"

value={auraEffect}

onChange={(e)=>

setAuraEffect(

Number(e.target.value)

)

}

/>

</label>







<label>

Anger Level:

<input

type="number"

value={angerLevel}

onChange={(e)=>

setAngerLevel(

Number(e.target.value)

)

}

/>

</label>







<label>

Wrath Level:

<input

type="number"

value={wrathLevel}

onChange={(e)=>

setWrathLevel(

Number(e.target.value)

)

}

/>

</label>







<label>

Haste Level:

<input

type="number"

value={hasteLevel}

onChange={(e)=>

setHasteLevel(

Number(e.target.value)

)

}

/>

</label>









<h3>
Flame Link Setup
</h3>







<label>

Carry Life:

<input

type="number"

value={auraLife}

onChange={(e)=>

setAuraLife(

Number(e.target.value)

)

}

/>

</label>







<label>

Flame Link Level:

<input

type="number"

value={auraFlameLevel}

onChange={(e)=>

setAuraFlameLevel(

Number(e.target.value)

)

}

/>

</label>







<label>

Link Effect:

<input

type="number"

value={auraLinkEffect}

onChange={(e)=>

setAuraLinkEffect(

Number(e.target.value)

)

}

/>

</label>









<h3>
Smite / Stormblast
</h3>







<label>

Smite Level:

<input

type="number"

value={smiteLevel}

onChange={(e)=>

setSmiteLevel(

Number(e.target.value)

)

}

/>

</label>







<label>

Stormblast Level:

<input

type="number"

value={stormblastLevel}

onChange={(e)=>

setStormblastLevel(

Number(e.target.value)

)

}

/>

</label>









<h3>
Enmity's Embrace
</h3>







<label>

Base Fire Resistance:

<input

type="number"

value={fireResistance}

onChange={(e)=>

setFireResistance(

Number(e.target.value)

)

}

/>

</label>







<label>

Fire Resistance Aura 75% purity of ele and fire:

<input

type="checkbox"

checked={fireAuraEnabled}

onChange={(e)=>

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

onChange={(e)=>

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

onChange={(e)=>

setReducedFireResistance(

Number(e.target.value)

)

}

/>

</label>







</div>

);


}