"use client";

import { useState } from "react";

import EquationPreview from "../preview/EquationPreview";

import MathKeyboard, { MathButton } from "./MathKeyboard";


interface Props {

    onSolve: (problem: {

        operation: string;

        expression: string;

        lowerLimit: string;

        upperLimit: string;

    }) => void;

    loading: boolean;

}



export default function ExpressionEditor({

    onSolve,

    loading

}: Props) {


    const [operation, setOperation] = useState<
        "integral" | "derivative"
    >("integral");


    const [expression, setExpression] =
        useState("");


    const [cursorPosition, setCursorPosition] =
        useState(0);


    const [lowerLimit, setLowerLimit] =
        useState("");


    const [upperLimit, setUpperLimit] =
        useState("");



    function insertValue(button: MathButton) {


        const before =
            expression.slice(0, cursorPosition);


        const after =
            expression.slice(cursorPosition);



        const newExpression =
            before +
            button.value +
            after;



        setExpression(newExpression);



        const newCursor =
            cursorPosition +
            button.value.length +
            (button.cursorOffset ?? 0);



        setCursorPosition(newCursor);



        setTimeout(() => {


            const input =
                document.querySelector(
                    'input[data-expression="true"]'
                ) as HTMLInputElement | null;



            if (input) {


                input.focus();


                input.setSelectionRange(

                    newCursor,

                    newCursor

                );

            }


        }, 0);

    }



    function solve() {


        onSolve({

            operation,

            expression,

            lowerLimit,

            upperLimit

        });


    }



    return (

        <section
            className="
                space-y-8
            "
        >


            {/* Operation selector */}

            <div
                className="
                    flex
                    gap-4
                "
            >


                <button

                    onClick={() =>
                        setOperation("integral")
                    }

                    className={`
                        flex-1
                        rounded-xl
                        py-3
                        transition

                        ${
                            operation === "integral"

                            ? "bg-blue-600 text-white"

                            : "bg-zinc-800 text-zinc-300"

                        }
                    `}

                >

                    ∫ Integral

                </button>



                <button

                    onClick={() =>
                        setOperation("derivative")
                    }

                    className={`
                        flex-1
                        rounded-xl
                        py-3
                        transition

                        ${
                            operation === "derivative"

                            ? "bg-blue-600 text-white"

                            : "bg-zinc-800 text-zinc-300"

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



            {/* Function input */}

            <div
                className="
                    space-y-3
                "
            >


                <label
                    className="
                        text-zinc-400
                    "
                >

                    Function

                </label>



                <input

                    data-expression="true"

                    value={expression}

                    onChange={(e) => {


                        setExpression(
                            e.target.value
                        );


                        setCursorPosition(
                            e.target.selectionStart ?? 0
                        );


                    }}


                    onClick={(e) => {


                        setCursorPosition(
                            e.currentTarget.selectionStart ?? 0
                        );


                    }}


                    onKeyUp={(e) => {


                        setCursorPosition(
                            e.currentTarget.selectionStart ?? 0
                        );


                    }}


                    className="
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

                    <div
                        className="
                            grid
                            grid-cols-2
                            gap-4
                        "
                    >


                        <input

                            value={lowerLimit}

                            onChange={(e) =>
                                setLowerLimit(
                                    e.target.value
                                )
                            }

                            placeholder="Lower limit"

                            className="
                                rounded-xl
                                bg-zinc-800
                                border
                                border-zinc-700
                                p-4
                                text-white
                            "

                        />



                        <input

                            value={upperLimit}

                            onChange={(e) =>
                                setUpperLimit(
                                    e.target.value
                                )
                            }

                            placeholder="Upper limit"

                            className="
                                rounded-xl
                                bg-zinc-800
                                border
                                border-zinc-700
                                p-4
                                text-white
                            "

                        />


                    </div>

                )

            }



            {/* Solve button */}

            <button

                onClick={solve}

                disabled={loading}

                className="
                    w-full
                    rounded-xl
                    bg-blue-600
                    py-4
                    font-semibold
                    hover:bg-blue-500
                    disabled:bg-zinc-700
                    transition
                "

            >

                {

                    loading

                    ? "Solving..."

                    : "Solve Problem"

                }

            </button>


        </section>

    );

}