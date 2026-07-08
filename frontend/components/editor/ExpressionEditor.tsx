"use client";

import { useState } from "react";

import EquationPreview from "../preview/EquationPreview";

import MathKeyboard from "./MathKeyboard";


export default function ExpressionEditor() {

    const [operation, setOperation] = useState<
        "integral" | "derivative"
    >("integral");


    const [expression, setExpression] = useState("");

    const [lowerLimit, setLowerLimit] = useState("");

    const [upperLimit, setUpperLimit] = useState("");



    return (

        <section className="space-y-8">


            {/* Operation selector */}

            <div className="flex gap-4">


                <button

                    onClick={() => setOperation("integral")}

                    className={`
                        flex-1
                        rounded-xl
                        py-3
                        transition
                        ${
                            operation === "integral"
                            ?
                            "bg-blue-600 text-white"
                            :
                            "bg-zinc-800 text-zinc-300"
                        }
                    `}

                >

                    ∫ Integral

                </button>



                <button

                    onClick={() => setOperation("derivative")}

                    className={`
                        flex-1
                        rounded-xl
                        py-3
                        transition
                        ${
                            operation === "derivative"
                            ?
                            "bg-blue-600 text-white"
                            :
                            "bg-zinc-800 text-zinc-300"
                        }
                    `}

                >

                    d/dx Derivative

                </button>


            </div>



            {/* Preview */}

            <EquationPreview

                operation={operation}

                expression={expression}

                lowerLimit={lowerLimit}

                upperLimit={upperLimit}

            />



            {/* Expression input */}

            <div>


                <label className="text-zinc-400">

                    Function

                </label>


                <input

                    value={expression}

                    onChange={(e)=>
                        setExpression(e.target.value)
                    }

                    placeholder="Example: x^2 + sin(x)"

                    className="
                        mt-2
                        w-full
                        rounded-xl
                        bg-zinc-800
                        border
                        border-zinc-700
                        p-4
                        text-white
                        outline-none
                        focus:border-blue-500
                    "

                />
                
                <MathKeyboard

                    onInsert={insertValue}

                />


            </div>



            {/* Limits */}

            {
                operation === "integral" && (

                    <div className="grid grid-cols-2 gap-4">


                        <input

                            value={lowerLimit}

                            onChange={(e)=>
                                setLowerLimit(e.target.value)
                            }

                            placeholder="Lower limit"

                            className="
                                rounded-xl
                                bg-zinc-800
                                border
                                border-zinc-700
                                p-4
                            "

                        />


                        <input

                            value={upperLimit}

                            onChange={(e)=>
                                setUpperLimit(e.target.value)
                            }

                            placeholder="Upper limit"

                            className="
                                rounded-xl
                                bg-zinc-800
                                border
                                border-zinc-700
                                p-4
                            "

                        />


                    </div>

                )
            }


        </section>

    );
    function insertValue(value:string){
        setExpression(
            expression + value
        );
    }

}