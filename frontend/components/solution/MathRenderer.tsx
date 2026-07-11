"use client";

import { BlockMath } from "react-katex";

import "katex/dist/katex.min.css";


interface Props {

    math: string;

}


export default function MathRenderer({

    math

}: Props) {


    return (

        <BlockMath

            math={math}

        />

    );

}