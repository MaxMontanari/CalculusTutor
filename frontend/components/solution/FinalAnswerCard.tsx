"use client";

import MathRenderer from "./MathRenderer";


interface Props {

    answer: string;

}


export default function FinalAnswerCard({

    answer

}: Props) {


    return (

        <div

            className="
                rounded-xl
                border
                border-blue-500
                bg-zinc-900
                p-6
            "

        >

            <h3

                className="
                    text-xl
                    font-bold
                    mb-4
                "

            >

                Final Answer

            </h3>


            <MathRenderer

                math={answer}

            />


        </div>

    );

}