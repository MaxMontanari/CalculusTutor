"use client";

import { useState } from "react";

import Header from "../components/layout/Header";

import Card from "../components/ui/Card";

import SolutionPanel from "../components/solution/SolutionPanel";

import ExpressionEditor from "../components/editor/ExpressionEditor";

import { Solution } from "../types/solution";


export default function Home() {


    const [solution, setSolution] =
        useState<Solution | null>(null);


    const [loading, setLoading] =
        useState(false);



    async function solveProblem(problemData: {

        operation: string;

        expression: string;

        lowerLimit: string;

        upperLimit: string;

    }) {


        setLoading(true);

        setSolution(null);


        try {


            const response = await fetch(

                "http://127.0.0.1:8000/solve",

                {

                    method: "POST",

                    headers: {

                        "Content-Type": "application/json"

                    },

                    body: JSON.stringify(problemData)

                }

            );


            if (!response.ok) {

                const errorText = await response.text();

                console.error(errorText);

                throw new Error(errorText);

            }


            const data: Solution =
                await response.json();


            setSolution(data);


        }

        catch (error) {


            setSolution({

                problem: "",

                steps: [

                    {

                        title: "Error",

                        content:
                            "Unable to contact the backend."

                    }

                ],

                finalAnswer: ""

            });


            console.error(error);


        }

        finally {


            setLoading(false);


        }


    }



    return (

        <main

            className="
                min-h-screen
                bg-zinc-950
                text-white
                flex
                justify-center
                p-6
            "

        >


            <Card

                className="
                    w-full
                    max-w-5xl
                "

            >


                <Header />


                <ExpressionEditor

                    onSolve={solveProblem}

                    loading={loading}

                />


                <SolutionPanel

                    solution={solution}

                    loading={loading}

                />

                <footer
                    className="
                        mt-10
                        pt-6
                        border-t
                        border-zinc-800
                        text-center
                        text-sm
                        text-zinc-500
                    "
                >

                    Created by MAX

                </footer>


            </Card>


        </main>

    );

}