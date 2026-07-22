import React from "react";



interface FlameLinkPanelProps {



    life:number;

    setLife:(value:number)=>void;



    flameLevel:number;

    setFlameLevel:(value:number)=>void;



    linkEffect:number;

    setLinkEffect:(value:number)=>void;



    smiteLevel:number;

    setSmiteLevel:(value:number)=>void;



    stormblastLevel:number;

    setStormblastLevel:(value:number)=>void;



}





export default function FlameLinkPanel({



    life,

    setLife,



    flameLevel,

    setFlameLevel,



    linkEffect,

    setLinkEffect,



    smiteLevel,

    setSmiteLevel,



    stormblastLevel,

    setStormblastLevel



}:FlameLinkPanelProps){





    return (


        <div className="panel">


            <h2>
                Flame Link Aurabot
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


                Link Effect:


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