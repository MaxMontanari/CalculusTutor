"use client";

import { useRef, useState } from "react";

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



    const [lowerLimit, setLowerLimit] =
        useState("");



    const [upperLimit, setUpperLimit] =
        useState("");



    const [activeInput, setActiveInput] =
        useState<
            "expression" | "lower" | "upper"
        >("expression");



    // Separate cursor positions

    const [expressionCursor, setExpressionCursor] =
        useState(0);


    const [lowerCursor, setLowerCursor] =
        useState(0);


    const [upperCursor, setUpperCursor] =
        useState(0);




    // Input references

    const expressionRef =
        useRef<HTMLInputElement | null>(null);


    const lowerRef =
        useRef<HTMLInputElement | null>(null);


    const upperRef =
        useRef<HTMLInputElement | null>(null);





    function insertValue(button: MathButton) {


        let currentValue = "";

        let cursor = 0;



        if (activeInput === "expression") {


            currentValue = expression;

            cursor = expressionCursor;


        }


        else if (activeInput === "lower") {


            currentValue = lowerLimit;

            cursor = lowerCursor;


        }


        else {


            currentValue = upperLimit;

            cursor = upperCursor;


        }





        const before =
            currentValue.slice(
                0,
                cursor
            );


        const after =
            currentValue.slice(
                cursor
            );



        const newValue =
            before +
            button.value +
            after;




        const newCursor =

            cursor +
            button.value.length +
            (button.cursorOffset ?? 0);






        if (activeInput === "expression") {


            setExpression(newValue);

            setExpressionCursor(newCursor);


            setTimeout(()=>{


                expressionRef.current?.focus();


                expressionRef.current?.setSelectionRange(

                    newCursor,

                    newCursor

                );


            },0);


        }



        else if (activeInput === "lower") {


            setLowerLimit(newValue);

            setLowerCursor(newCursor);


            setTimeout(()=>{


                lowerRef.current?.focus();


                lowerRef.current?.setSelectionRange(

                    newCursor,

                    newCursor

                );


            },0);


        }



        else {


            setUpperLimit(newValue);

            setUpperCursor(newCursor);


            setTimeout(()=>{


                upperRef.current?.focus();


                upperRef.current?.setSelectionRange(

                    newCursor,

                    newCursor

                );


            },0);


        }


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


            <div className="space-y-3">


                <label className="text-zinc-400">

                    Function

                </label>



                <input


                    ref={expressionRef}


                    value={expression}



                    onChange={(e)=>{


                        setExpression(
                            e.target.value
                        );


                        setExpressionCursor(

                            e.target.selectionStart ?? 0

                        );


                    }}



                    onClick={(e)=>{


                        setActiveInput(
                            "expression"
                        );


                        setExpressionCursor(

                            e.currentTarget.selectionStart ?? 0

                        );


                    }}



                    onKeyUp={(e)=>{


                        setExpressionCursor(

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

            </div>






            {/* Integral limits */}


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


                            ref={lowerRef}


                            value={lowerLimit}



                            onChange={(e)=>{


                                setLowerLimit(
                                    e.target.value
                                );


                                setLowerCursor(

                                    e.target.selectionStart ?? 0

                                );


                            }}



                            onClick={(e)=>{


                                setActiveInput(
                                    "lower"
                                );


                                setLowerCursor(

                                    e.currentTarget.selectionStart ?? 0

                                );


                            }}



                            onKeyUp={(e)=>{


                                setLowerCursor(

                                    e.currentTarget.selectionStart ?? 0

                                );


                            }}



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


                            ref={upperRef}


                            value={upperLimit}



                            onChange={(e)=>{


                                setUpperLimit(
                                    e.target.value
                                );


                                setUpperCursor(

                                    e.target.selectionStart ?? 0

                                );


                            }}



                            onClick={(e)=>{


                                setActiveInput(
                                    "upper"
                                );


                                setUpperCursor(

                                    e.currentTarget.selectionStart ?? 0

                                );


                            }}



                            onKeyUp={(e)=>{


                                setUpperCursor(

                                    e.currentTarget.selectionStart ?? 0

                                );


                            }}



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







            {/* Keyboard */}


            <MathKeyboard

                onInsert={insertValue}

            />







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