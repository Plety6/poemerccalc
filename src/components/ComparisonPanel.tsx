interface ComparisonPanelProps {

    auraTotal:number;

    flameTotal:number;

    winner:string;

}



function ComparisonPanel({

    auraTotal,

    flameTotal,

    winner

}:ComparisonPanelProps) {



    const difference =

        Math.abs(

            auraTotal -

            flameTotal

        );



    const percent =

        (

            difference /

            Math.min(

                auraTotal,

                flameTotal

            )

        )

        *

        100;




    return (

        <div className="panel">


            <h2>
                Build Comparison
            </h2>



            <div>

                <h3>
                    Aura Effect Aurabot
                </h3>


                <p>
                    DPS:
                    {" "}
                    {auraTotal.toFixed(0)}
                </p>


            </div>





            <div>

                <h3>
                    Flame Link Aurabot
                </h3>


                <p>
                    DPS:
                    {" "}
                    {flameTotal.toFixed(0)}
                </p>


            </div>





            <hr/>





            <h2>
                Winner:
            </h2>


            <h3>

                {winner}

            </h3>





            <p>

                Difference:

                {" "}

                {percent.toFixed(1)}

                %

            </p>



        </div>

    );

}



export default ComparisonPanel;