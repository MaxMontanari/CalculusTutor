'use client';

import { BlockMath } from "react-katex";

interface Props {

    expression: string;

}

export default function EquationPreview({

    expression

}: Props) {

    return (

        <div
            className="
            my-10
            flex
            justify-center
            items-center
            min-h-28
            rounded-xl
            bg-zinc-950
            border
            border-zinc-800
        "
        >

            <div className="text-3xl">

                <BlockMath>

                    {expression}

                </BlockMath>

            </div>

        </div>

    );

}