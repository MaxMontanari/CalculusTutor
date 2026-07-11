"use client";

import { useState } from "react";

import MarkdownRenderer from "./MarkdownRenderer";

interface Props {

    title: string;

    content: string;

    defaultOpen?: boolean;

}

export default function SolutionSection({

    title,

    content,

    defaultOpen = true

}: Props) {

    const [open, setOpen] = useState(defaultOpen);

    return (

        <section
            className="
                rounded-2xl
                border
                border-zinc-800
                bg-zinc-900
                overflow-hidden
            "
        >

            <button

                onClick={() => setOpen(!open)}

                className="
                    w-full
                    flex
                    items-center
                    justify-between
                    px-6
                    py-5
                    hover:bg-zinc-800
                    transition-colors
                    text-left
                "

            >

                <div
                    className="
                        flex
                        items-center
                        gap-3
                    "
                >

                    <span
                        className="
                            text-blue-400
                            text-lg
                            font-semibold
                            select-none
                        "
                    >

                        {open ? "▼" : "▶"}

                    </span>

                    <h3
                        className="
                            text-lg
                            font-semibold
                            text-white
                        "
                    >

                        {title}

                    </h3>

                </div>

            </button>

            <div

                className={`
                    transition-all
                    duration-300
                    overflow-hidden
                    ${
                        open
                            ? "max-h-[3000px] opacity-100"
                            : "max-h-0 opacity-0"
                    }
                `}

            >

                <div
                    className="
                        border-t
                        border-zinc-800
                        px-8
                        py-6
                    "
                >

            <MarkdownRenderer>

                {content}

            </MarkdownRenderer>

                </div>

            </div>

        </section>

    );

}