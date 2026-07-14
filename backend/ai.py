from openai import OpenAI

from models import Problem, Solution

from prompts import build_prompt

from dotenv import load_dotenv

from formatter import repair_markdown

import os


load_dotenv()


api_key = os.getenv("OPENAI_API_KEY")

print("API KEY FOUND:", api_key is not None)

client = OpenAI(
    api_key=api_key
)



def solve_calculus_problem(problem: Problem) -> Solution:


    response = client.chat.completions.parse(

        model="gpt-5",

        messages=[

            {
                "role": "system",
                "content":
                    "You are an expert calculus professor. "
                    "Provide accurate and concise mathematical solutions."
            },

            {
                "role": "user",
                "content": build_prompt(problem)
            }

        ],

        response_format=Solution,

    )


    solution = response.choices[0].message.parsed


    if solution is None:

        raise RuntimeError(
            "The AI did not return a valid structured response."
        )


    for step in solution.steps:
        step.content = repair_markdown(step.content)

    solution.problem = repair_markdown(solution.problem)

    solution.finalAnswer = repair_markdown(solution.finalAnswer)

    return solution.model_dump()