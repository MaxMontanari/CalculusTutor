"use client";

import SolutionSection from "./SolutionSection";
import FinalAnswerCard from "./FinalAnswerCard";

import { Solution } from "../../types/solution";

interface Props {

    solution: Solution | null;

}

export default function SolutionPanel({

    solution

}: Props) {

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