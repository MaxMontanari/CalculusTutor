"use client";

import { BlockMath } from "react-katex";

import "katex/dist/katex.min.css";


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
                bg-zinc-900
                border
                border-blue-600/40
                p-6
                mt-6
                final-answer
            "

        >

            <h3

                className="
                    text-xl
                    font-semibold
                    text-white
                    mb-4
                "

            >

                Final Answer

            </h3>


            <div

                className="
                    text-white
                    overflow-x-auto
                "

            >

                <BlockMath

                    math={answer}

                />

            </div>


        </div>

    );

}