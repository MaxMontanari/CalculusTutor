"use client";

import SolutionSection from "./SolutionSection";
import FinalAnswerCard from "./FinalAnswerCard";

import { Solution } from "../../types/solution";


interface Props {

    solution: Solution | null;

    loading: boolean;

}


export default function SolutionPanel({

    solution,

    loading

}: Props) {


    if (loading) {

        return (

            <section
                className="
                    mt-8
                    flex
                    flex-col
                    items-center
                    justify-center
                    py-12
                    text-zinc-300
                "
            >

                <div
                    className="
                        flex
                        gap-3
                        mb-6
                    "
                >

                    <span
                        className="
                            w-3
                            h-3
                            rounded-full
                            bg-blue-500
                            animate-bounce
                        "
                    />

                    <span
                        className="
                            w-3
                            h-3
                            rounded-full
                            bg-blue-500
                            animate-bounce
                            [animation-delay:200ms]
                        "
                    />

                 <span
                    className="
                            w-3
                            h-3
                            rounded-full
                            bg-blue-500
                            animate-bounce
                            [animation-delay:400ms]
                        "
                    />

                </div>


                <p
                    className="
                        text-xl
                        font-medium
                    "
                >
                    Solving problem...
                </p>


                <p
                    className="
                        text-sm
                        text-zinc-500
                        mt-2
                    "
                >
                    The AI professor is working through the solution.
                </p>

            </section>

        );

    }


    if (!solution) {

        return null;

    }

    return (

        <section
            className="
                mt-8
                space-y-6
            "
        >

            <div
                className="
                    flex
                    items-center
                    gap-3
                "
            >

                <div className="h-px flex-1 bg-zinc-800"/>

                <h2
                    className="
                        text-2xl
                        font-bold
                        text-white
                    "
                >

                    Solution

                </h2>

                <div className="h-px flex-1 bg-zinc-800"/>

            </div>

            <SolutionSection

                title="Problem"

                content={solution.problem}

                defaultOpen={true}

            />

            {

                solution.steps.map(

                    (step, index) => (

                        <SolutionSection

                            key={index}

                            title={step.title}

                            content={step.content}

                            defaultOpen={index === 0}

                        />

                    )

                )

            }

            <FinalAnswerCard

                answer={solution.finalAnswer}

            />

        </section>

    );

}