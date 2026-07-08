'use client';


import { useState } from "react";


import Header from "../components/layout/Header";

import Card from "../components/ui/Card";

import SolutionPanel from "../components/solution/SolutionPanel";

import ExpressionEditor from "../components/editor/ExpressionEditor";


export default function Home() {


    const [answer,setAnswer] = useState("");



    return (

        <main

            className="
                min-h-screen
                bg-zinc-950
                flex
                justify-center
                p-6
                text-white
            "

        >


            <Card

                className="
                    w-full
                    max-w-5xl
                "

            >


                <Header />

                <ExpressionEditor />

                <SolutionPanel answer={answer}/>


                <button

                    onClick={()=>

                        setAnswer(
                            "The AI solution will appear here."
                        )

                    }

                    className="
                        w-full
                        rounded-xl
                        bg-blue-600
                        hover:bg-blue-500
                        py-4
                        font-semibold
                    "

                >

                    Solve Problem

                </button>



                <SolutionPanel

                    answer={answer}

                />


            </Card>


        </main>

    );

}