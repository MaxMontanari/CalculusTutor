from fastapi import FastAPI
from fastapi import HTTPException
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

app = FastAPI()


class Problem(BaseModel):
    question: str


@app.get("/")
def home():
    return {
        "message": "AI Calculus Tutor Backend is running!"
    }


@app.post("/solve")
def solve(problem: Problem):

    prompt = f"""
You are a calculus professor.

Solve the following exercise.

Show every step.

Use LaTeX.

Problem:

{problem.question}
"""

    try:
        #response = client.responses.create(
        #    model="gpt-5",
        #    input=prompt,
        #)

        #return {
        #    "answer": response.output_text
        #}
        return {
            "answer": """
# Solution

We want to compute

$$
\\int x^2\\sin(x)\\,dx
$$

## Step 1

Use integration by parts.

Choose

- u = x²
- dv = sin(x)dx

## Step 2

Differentiate and integrate.

du = 2x dx

v = -cos(x)

## Step 3

Apply integration by parts.

## Final Answer

$$
-x^2\\cos(x)+2x\\sin(x)+2\\cos(x)+C
$$
"""
}

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )