"use client";

export interface MathButton {
    label: string;
    value: string;
    cursorOffset?: number;
}

interface Props {
    onInsert: (button: MathButton) => void;
}

export default function MathKeyboard({ onInsert }: Props) {

    const buttons: MathButton[] = [

        {
            label: "x²",
            value: "^(2)",
            cursorOffset: 2
        },

        {
            label: "xⁿ",
            value: "^()",
            cursorOffset: -1
        },

        {
            label: "√",
            value: "sqrt()",
            cursorOffset: -1
        },

        {
            label: "⅟",
            value: "frac()()",
            cursorOffset: -3
        },

        {
            label: "sin",
            value: "sin()",
            cursorOffset: -1
        },

        {
            label: "cos",
            value: "cos()",
            cursorOffset: -1
        },

        {
            label: "tan",
            value: "tan()",
            cursorOffset: -1
        },

        {
            label: "ln",
            value: "ln()",
            cursorOffset: -1
        },

        {
            label: "π",
            value: "pi"
        },

        {
            label: "e",
            value: "e"
        },

        {
            label: "(",
            value: "("
        },

        {
            label: ")",
            value: ")"
        }

    ];

    return (

        <div className="grid grid-cols-4 gap-2 mt-5">

            {buttons.map(button => (

                <button

                    key={button.label}

                    onClick={() => onInsert(button)}

                    className="
                        h-10
                        rounded-lg
                        bg-zinc-800
                        hover:bg-zinc-700
                        text-sm
                        text-zinc-200
                        transition
                    "

                >

                    {button.label}

                </button>

            ))}

        </div>

    );

}