"use client";

import ReactMarkdown from "react-markdown";

import remarkMath from "remark-math";

import rehypeKatex from "rehype-katex";

import "katex/dist/katex.min.css";


interface Props {

    children:string;

}


export default function MarkdownRenderer({

    children

}:Props){


    return (

        <div
            className="
            prose
            prose-invert
            max-w-none

            text-lg

            prose-p:text-lg
            prose-p:leading-8

            prose-li:text-lg
            prose-li:leading-8

            prose-headings:text-xl
            prose-headings:text-white

            prose-strong:text-white
            "
        >

            <ReactMarkdown

                remarkPlugins={[remarkMath]}

                rehypePlugins={[rehypeKatex]}

            >

                {children}

            </ReactMarkdown>

        </div>

    );

}