"use client";

interface Props {

    onInsert: (value: string) => void;

}


export default function MathKeyboard({

    onInsert

}: Props) {


    const buttons = [

        {
            label: "x²",
            value: "^(2)"
        },

        {
            label: "xⁿ",
            value: "^()"
        },

        {
            label: "√",
            value: "sqrt()"
        },

        {
            label: "sin",
            value: "sin()"
        },

        {
            label: "cos",
            value: "cos()"
        },

        {
            label: "tan",
            value: "tan()"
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
            label: "÷",
            value: "/"
        },

        {
            label: "×",
            value: "*"
        },

        {
            label: "+",
            value: "+"
        },

        {
            label: "-",
            value: "-"
        },

        {
            label: "(",
            value: "("
        },

        {
            label: ")",
            value: ")"
        },
        
        {
            label:"x",
            value:"x"
        },

        {
            label:"y",
            value:"y"
        },

        {
            label:"0",
            value:"0"
        },

        {
            label:"1",
            value:"1"
        },

        {
            label:"2",
            value:"2"
        },

        {
            label:"3",
            value:"3"
        },

    ];



    return (

        <div

            className="
                grid
                grid-cols-4
                gap-3
                mt-6
            "

        >

            {
                buttons.map((button)=>(

                    <button

                        key={button.label}

                        onClick={() =>
                            onInsert(button.value)
                        }

                        className="
                            rounded-xl
                            bg-zinc-800
                            hover:bg-zinc-700
                            py-3
                            text-lg
                            text-white
                            transition
                        "

                    >

                        {button.label}

                    </button>

                ))
            }


        </div>

    );

}