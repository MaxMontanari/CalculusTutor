'use client';

interface Props {

    value: string;

    setValue: (value: string) => void;

}

export default function MathKeyboard({

    value,

    setValue

}: Props) {

    const insert = (text: string) => {

        setValue(value + text);

    };



    const buttons = [

        ["x²", "^2"],
        ["xⁿ", "^()"],
        ["√", "sqrt()"],
        ["π", "pi"],
        ["e", "e"],
        ["|x|", "abs()"],
        ["∞", "infinity"],

        ["sin", "sin()"],
        ["cos", "cos()"],
        ["tan", "tan()"],
        ["ln", "ln()"],
        ["log", "log()"],
        ["exp", "exp()"],

        ["(", "("],
        [")", ")"],
        ["[", "["],
        ["]", "]"],
        ["+", "+"],
        ["−", "-"],
        ["×", "*"],
        ["÷", "/"]

    ];



    return (

        <div
            className="
                mt-8
                rounded-xl
                bg-zinc-900
                border
                border-zinc-700
                p-4
            "
        >

            <div
                className="
                    grid
                    grid-cols-7
                    gap-3
                "
            >

                {

                    buttons.map(([label, value]) => (

                        <button

                            key={label}

                            onClick={() => insert(value)}

                            className="
                                rounded-lg
                                bg-zinc-800
                                hover:bg-blue-600
                                transition
                                py-3
                                font-semibold
                                text-lg
                            "

                        >

                            {label}

                        </button>

                    ))

                }

            </div>



            <div className="flex gap-3 mt-4">

                <button

                    onClick={() =>
                        setValue(value.slice(0, -1))
                    }

                    className="
                        flex-1
                        rounded-lg
                        bg-zinc-800
                        hover:bg-red-600
                        py-3
                        transition
                    "

                >

                    ⌫ Delete

                </button>



                <button

                    onClick={() =>
                        setValue("")
                    }

                    className="
                        flex-1
                        rounded-lg
                        bg-zinc-800
                        hover:bg-red-600
                        py-3
                        transition
                    "

                >

                    Clear

                </button>

            </div>

        </div>

    );

}