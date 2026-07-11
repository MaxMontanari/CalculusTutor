from fastapi import FastAPI
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware

import json
import os

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Problem(BaseModel):

    operation: str

    expression: str

    lowerLimit: str = ""

    upperLimit: str = ""


@app.get("/")
def home():

    return {

        "message": "AI Calculus Tutor Backend is running!"

    }


@app.post("/solve")
def solve(problem: Problem):

    prompt = f"""
You are an expert university calculus professor.

Your task is to solve calculus problems while teaching the student.

Return ONLY valid JSON.

Do NOT return anything outside the JSON.

Do NOT wrap the JSON in Markdown code blocks.

The JSON MUST have exactly this structure:

{{
    "problem": "...",

    "steps": [
        {{
            "title": "...",
            "content": "..."
        }}
    ],

    "finalAnswer": "..."
}}


GENERAL RULES:

- Explain the solution clearly and pedagogically.
- Include the necessary mathematical reasoning.
- Adapt the amount of explanation to the difficulty.
- Keep simple problems concise.
- Do not skip important mathematical steps.


PROBLEM FIELD:

- The "problem" field must briefly restate the exercise.


STEPS FIELD:

- The "steps" field must contain the logical progression of the solution.
- Each step must have a descriptive title.
- The "content" field must be valid Markdown.

CONTENT FORMATTING:

The "content" field must use Markdown formatting.

Mathematical expressions inside "content" MUST use LaTeX delimiters.

For inline mathematics use:

$...$

Example:

The derivative of $x^2$ is $2x$.


For important equations use display mathematics:

$$
...
$$

Example:

$$
\\frac{{d}}{{dx}}x^2=2x
$$


STRICT LATEX RULES:

- Never write LaTeX commands outside $...$ or $$...$$.
- Never output raw LaTeX expressions without delimiters.

Incorrect:

\\frac{{d}}{{dx}}x^2=2x


Correct:

$$
\\frac{{d}}{{dx}}x^2=2x
$$


- Always close every $ and $$ delimiter.
- Separate text and display equations with blank lines.
- Do not use:
\\[
\\]

or:

\\(
\\)


FINAL ANSWER FIELD:

The "finalAnswer" field must contain ONLY the final mathematical answer.

Rules:

- No explanations.
- No words.
- No Markdown.
- Use exactly one boxed LaTeX expression.

Correct:

\\boxed{{3x^2+\\cos(x)}}


Incorrect:

The answer is:

$$
\\boxed{{3x^2+\\cos(x)}}
$$


Before returning:

1. Verify that the JSON is valid.
2. Verify that all strings are properly closed.
3. Verify that all LaTeX expressions are correctly delimited.
4. Verify that no LaTeX command appears outside math delimiters.


--------------------------------------------

Operation:
{problem.operation}

Expression:
{problem.expression}

Lower limit:
{problem.lowerLimit}

Upper limit:
{problem.upperLimit}

"""

    try:

        response = client.responses.create(

            model="gpt-5-mini",

            max_output_tokens=1000,

            input=prompt,

            text={

                "format": {

                    "type": "json_schema",

                    "name": "calculus_solution",

                    "schema": {

                        "type": "object",

                        "properties": {

                            "problem": {

                                "type": "string"

                            },

                            "steps": {

                                "type": "array",

                                "items": {

                                    "type": "object",

                                    "properties": {

                                        "title": {

                                            "type": "string"

                                        },

                                        "content": {

                                            "type": "string"

                                        }

                                    },

                                    "required": [

                                        "title",

                                        "content"

                                    ],

                                    "additionalProperties": False

                                }

                            },

                            "finalAnswer": {

                                "type": "string"

                            }

                        },

                        "required": [

                            "problem",

                            "steps",

                            "finalAnswer"

                        ],

                        "additionalProperties": False

                    }

                }

            }

        )

        solution = json.loads(response.output_text)

        return solution

    except Exception as e:

        return {

            "problem": "",

            "steps": [

                {

                    "title": "Error",

                    "content": str(e)

                }

            ],

            "finalAnswer": ""

        }