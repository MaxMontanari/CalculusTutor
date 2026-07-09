"use client";

import { useState } from "react";

import EquationPreview from "../preview/EquationPreview";
import MathKeyboard, { MathButton } from "./MathKeyboard";

interface Props {

    operation: "integral" | "derivative";

    setOperation: React.Dispatch<
        React.SetStateAction<"integral" | "derivative">
    >;

    expression: string;

    setExpression: React.Dispatch<
        React.SetStateAction<string>
    >;

    lowerLimit: string;

    setLowerLimit: React.Dispatch<
        React.SetStateAction<string>
    >;

    upperLimit: string;

    setUpperLimit: React.Dispatch<
        React.SetStateAction<string>
    >;

}

export default function ExpressionEditor({

    operation,
    setOperation,

    expression,
    setExpression,

    lowerLimit,
    setLowerLimit,

    upperLimit,
    setUpperLimit

}: Props) {

    const [cursorPosition, setCursorPosition] = useState(0);

    function insertValue(button: MathButton) {

        const before = expression.slice(0, cursorPosition);

        const after = expression.slice(cursorPosition);

        const newExpression =
            before +
            button.value +
            after;

        setExpression(newExpression);

        const offset =
            button.cursorOffset ?? 0;

        const newCursor =
            cursorPosition +
            button.value.length +
            offset;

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
                                ? "bg-blue-600 text-white"
                                : "bg-zinc-800 text-zinc-300"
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
                                ? "bg-blue-600 text-white"
                                : "bg-zinc-800 text-zinc-300"
                        }
                    `}

                >

                    d/dx Derivative

                </button>

            </div>

            {/* Live preview */}

            <EquationPreview

                operation={operation}

                expression={expression}

                lowerLimit={lowerLimit}

                upperLimit={upperLimit}

            />

            {/* Function */}

            <div>

                <label className="block mb-2 text-zinc-400">

                    Function

                </label>

                <input

                    data-expression="true"

                    value={expression}

                    onChange={(e) => {

                        setExpression(e.target.value);

                        setCursorPosition(
                            e.target.selectionStart || 0
                        );

                    }}

                    onClick={(e) => {

                        setCursorPosition(
                            e.currentTarget.selectionStart || 0
                        );

                    }}

                    onKeyUp={(e) => {

                        setCursorPosition(
                            e.currentTarget.selectionStart || 0
                        );

                    }}

                    placeholder="Example: x^2 + sin(x)"

                    className="
                        w-full
                        rounded-xl
                        border
                        border-zinc-700
                        bg-zinc-900
                        p-4
                        text-lg
                        outline-none
                        focus:border-blue-500
                    "

                />

                <MathKeyboard

                    onInsert={insertValue}

                />

            </div>

            {/* Integration limits */}

            {

                operation === "integral" && (

                    <div className="grid grid-cols-2 gap-4">

                        <input

                            value={lowerLimit}

                            onChange={(e) =>
                                setLowerLimit(e.target.value)
                            }

                            placeholder="Lower limit"

                            className="
                                rounded-xl
                                border
                                border-zinc-700
                                bg-zinc-900
                                p-4
                                outline-none
                                focus:border-blue-500
                            "

                        />

                        <input

                            value={upperLimit}

                            onChange={(e) =>
                                setUpperLimit(e.target.value)
                            }

                            placeholder="Upper limit"

                            className="
                                rounded-xl
                                border
                                border-zinc-700
                                bg-zinc-900
                                p-4
                                outline-none
                                focus:border-blue-500
                            "

                        />

                    </div>

                )

            }

        </section>

    );

}