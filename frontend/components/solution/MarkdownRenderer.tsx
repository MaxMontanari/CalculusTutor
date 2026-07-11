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