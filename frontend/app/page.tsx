'use client';

import { useState, useRef } from "react";

import EquationPreview from "../components/EquationPreview";
import { buildExpression } from "../lib/latex";

import MathKeyboard from "../components/MathKeyboard";

export default function Home() {

    const [operation, setOperation] = useState("integrate");

    const [functionInput, setFunctionInput] = useState("");

    const [lowerLimit, setLowerLimit] = useState("");

    const [upperLimit, setUpperLimit] = useState("");

    const [answer, setAnswer] = useState("");

    const textareaRef = useRef<HTMLTextAreaElement>(null);

    return (

        <main className="
            min-h-screen
            bg-zinc-950
            flex
            items-center
            justify-center
            p-6
            text-white
        ">

            <div className="
                w-full
                max-w-5xl
                bg-zinc-900
                rounded-2xl
                shadow-2xl
                p-10
                border
                border-zinc-800
            ">

                {/* Header */}

                <h1 className="
                    text-5xl
                    font-bold
                    text-center
                ">
                    AI Calculus Tutor
                </h1>

                <p className="
                    text-center
                    text-zinc-400
                    mt-4
                    mb-10
                    text-lg
                ">
                    Solve integrals and derivatives with detailed AI explanations.
                </p>



                {/* Operation */}

                <h2 className="
                    text-lg
                    font-semibold
                    mb-4
                ">
                    Choose operation
                </h2>

                <div className="
                    flex
                    gap-4
                ">

                    <button

                        onClick={() => setOperation("integrate")}

                        className={`
                            flex-1
                            py-4
                            rounded-xl
                            font-semibold
                            transition

                            ${
                                operation === "integrate"
                                    ? "bg-blue-600 text-white"
                                    : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
                            }

                        `}
                    >

                        ∫ Integrate

                    </button>

                    <button

                        onClick={() => setOperation("differentiate")}

                        className={`
                            flex-1
                            py-4
                            rounded-xl
                            font-semibold
                            transition

                            ${
                                operation === "differentiate"
                                    ? "bg-blue-600 text-white"
                                    : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
                            }

                        `}
                    >

                        d Differentiate

                    </button>

                </div>



                {/* Live equation */}

                <EquationPreview

                    expression={

                        buildExpression(

                            operation,

                            functionInput,

                            lowerLimit,

                            upperLimit

                        )

                    }

                />



                {/* Function */}

                <label className="
                    block
                    text-lg
                    font-semibold
                    mb-3
                ">
                    Function
                </label>

                <textarea
                    ref={textareaRef}

                    value={functionInput}

                    onChange={(e)=>setFunctionInput(e.target.value)}

                    placeholder={`
Examples:

x^2 sin(x)

e^(2x)

sqrt(x)
                    `}

                    className="
                        w-full
                        h-40
                        rounded-xl
                        bg-zinc-800
                        border
                        border-zinc-700
                        p-5
                        text-lg
                        text-white
                        placeholder:text-zinc-500
                        resize-none
                        focus:outline-none
                        focus:ring-2
                        focus:ring-blue-500
                    "

                />

                <MathKeyboard

                value={functionInput}

                setValue={setFunctionInput}

                />



                {/* Integration limits */}

                {

                    operation === "integrate" && (

                        <div className="
                            grid
                            grid-cols-2
                            gap-5
                            mt-6
                        ">

                            <div>

                                <label className="
                                    block
                                    mb-2
                                    text-zinc-300
                                ">
                                    Lower limit
                                </label>

                                <input

                                    value={lowerLimit}

                                    onChange={(e) =>
                                        setLowerLimit(e.target.value)
                                    }

                                    placeholder="0"

                                    className="
                                        w-full
                                        rounded-xl
                                        bg-zinc-800
                                        border
                                        border-zinc-700
                                        p-4
                                        text-white
                                        focus:outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                    "

                                />

                            </div>

                            <div>

                                <label className="
                                    block
                                    mb-2
                                    text-zinc-300
                                ">
                                    Upper limit
                                </label>

                                <input

                                    value={upperLimit}

                                    onChange={(e) =>
                                        setUpperLimit(e.target.value)
                                    }

                                    placeholder="π"

                                    className="
                                        w-full
                                        rounded-xl
                                        bg-zinc-800
                                        border
                                        border-zinc-700
                                        p-4
                                        text-white
                                        focus:outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                    "

                                />

                            </div>

                        </div>

                    )

                }



                {/* Solve button */}

                <button

                    onClick={() =>

                        setAnswer(

                            "The AI solution will appear here."

                        )

                    }

                    className="
                        w-full
                        mt-8
                        py-4
                        rounded-xl
                        bg-blue-600
                        hover:bg-blue-500
                        transition
                        text-lg
                        font-semibold
                    "

                >

                    Solve Problem

                </button>



                {/* Solution */}

                <section className="mt-10">

                    <h2 className="
                        text-2xl
                        font-bold
                        mb-4
                    ">
                        Solution
                    </h2>

                    <div className="
                        min-h-72
                        rounded-xl
                        bg-zinc-800
                        border
                        border-zinc-700
                        p-6
                        text-zinc-200
                        leading-8
                        whitespace-pre-wrap
                    ">

                        {

                            answer ||

                            "Your AI solution will appear here."

                        }

                    </div>

                </section>

            </div>

        </main>

    );

}