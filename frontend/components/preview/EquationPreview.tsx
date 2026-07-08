import { BlockMath } from "react-katex";


interface Props {

    operation:
        | "integral"
        | "derivative";

    expression: string;

    lowerLimit: string;

    upperLimit: string;

}



export default function EquationPreview({

    operation,

    expression,

    lowerLimit,

    upperLimit

}: Props) {


    let latex = "";



    if (operation === "integral") {


        if (lowerLimit && upperLimit) {

            latex =
            `\\int_{${lowerLimit}}^{${upperLimit}} ${expression || ""}\\,dx`;

        }

        else {

            latex =
            `\\int ${expression || ""}\\,dx`;

        }


    }



    else {


        latex =
        `\\frac{d}{dx}\\left(${expression || ""}\\right)`;

    }



    return (

        <div

            className="
                min-h-32
                flex
                items-center
                justify-center
                text-2xl
                text-white
            "

        >

            <BlockMath>

                {latex}

            </BlockMath>


        </div>

    );


}