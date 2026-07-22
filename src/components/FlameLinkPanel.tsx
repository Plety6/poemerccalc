interface FlameLinkPanelProps {

    life:number;
    setLife:(value:number)=>void;


    flameLevel:number;
    setFlameLevel:(value:number)=>void;


    linkEffect:number;
    setLinkEffect:(value:number)=>void;


    // =====================
    // AURABOT EFFECT
    // =====================

    auraEffect?:number;

setAuraEffect?:(value:number)=>void; 


    smiteLevel:number;
    setSmiteLevel:(value:number)=>void;


    stormblastLevel:number;
    setStormblastLevel:(value:number)=>void;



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





export default function FlameLinkPanel({


    life,
    setLife,


    flameLevel,
    setFlameLevel,


    linkEffect,
    setLinkEffect,


    auraEffect,
    setAuraEffect,


    smiteLevel,
    setSmiteLevel,


    stormblastLevel,
    setStormblastLevel,


    fireResistance,
    setFireResistance,


    fireAuraEnabled,
    setFireAuraEnabled,


    fireAuraEffect,
    setFireAuraEffect,


    reducedFireResistance,
    setReducedFireResistance



}:FlameLinkPanelProps){



return (

<div className="panel">


<h2>
Flame Link Support
</h2>




<label>

Carry Life:

<input

type="number"

value={life}

onChange={e=>

    setLife(

        Number(e.target.value)

    )

}

/>

</label>





<label>

Flame Link Level:

<input

type="number"

value={flameLevel}

onChange={e=>

    setFlameLevel(

        Number(e.target.value)

    )

}

/>

</label>





<label>

Flame Link Effect:

<input

type="number"

value={linkEffect}

onChange={e=>

    setLinkEffect(

        Number(e.target.value)

    )

}

/>

</label>





<h3>
Aurabot
</h3>


<label>

Aura Effect:

<input

type="number"

value={auraEffect ?? 0}

onChange={e=>

      setAuraEffect?.(
    Number(e.target.value)

    )

}

/>

</label>





<h3>
Enmity's Embrace
</h3>




<label>

Fire Resistance:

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

Aura Effect:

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






<h3>
Smite / Stormblast
</h3>





<label>

Smite Level:

<input

type="number"

value={smiteLevel}

onChange={e=>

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

onChange={e=>

    setStormblastLevel(

        Number(e.target.value)

    )

}

/>

</label>



</div>

);


}