"use client";

import { useState } from "react";

import Header from "../components/layout/Header";
import Card from "../components/ui/Card";
import SolutionPanel from "../components/solution/SolutionPanel";
import ExpressionEditor from "../components/editor/ExpressionEditor";

export default function Home() {

    const [operation, setOperation] = useState<
        "integral" | "derivative"
    >("integral");

    const [expression, setExpression] = useState("");

    const [lowerLimit, setLowerLimit] = useState("");

    const [upperLimit, setUpperLimit] = useState("");

    const [answer, setAnswer] = useState("");

    const [loading, setLoading] = useState(false);


    async function solve() {

        setLoading(true);

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/solve",
                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        operation,
                        expression,
                        lowerLimit,
                        upperLimit

                    })

                }
            );

            const data = await response.json();

            setAnswer(data.answer);

        }

        catch (error) {

            console.error(error);

            setAnswer(
                "Unable to contact the backend."
            );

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

                <ExpressionEditor

                    operation={operation}
                    setOperation={setOperation}

                    expression={expression}
                    setExpression={setExpression}

                    lowerLimit={lowerLimit}
                    setLowerLimit={setLowerLimit}

                    upperLimit={upperLimit}
                    setUpperLimit={setUpperLimit}

                />

                <button

                    onClick={solve}

                    className="
                        mt-6
                        w-full
                        rounded-xl
                        bg-blue-600
                        hover:bg-blue-500
                        py-4
                        font-semibold
                        transition
                    "

                >

                    {loading
                        ? "Solving..."
                        : "Solve Problem"}

                </button>

                {

                    answer && (

                        <SolutionPanel

                            answer={answer}

                        />

                    )

                }

            </Card>

        </main>

    );

}