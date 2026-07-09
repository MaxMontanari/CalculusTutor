from fastapi import FastAPI
from fastapi import HTTPException
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv
import os
from fastapi.middleware.cors import CORSMiddleware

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

Task:
- Solve the problem step by step.
- Never skip algebraic manipulations.
- Explain every theorem used.
- Use beautiful LaTeX.
- Put the final answer inside a boxed equation.

Operation:
{problem.operation}

Expression:
{problem.expression}

Lower integration limit:
{problem.lowerLimit}

Upper integration limit:
{problem.upperLimit}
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

    "answer": f"""
### Request received

Operation: {problem.operation}

Expression:

{problem.expression}

Lower limit:

{problem.lowerLimit}

Upper limit:

{problem.upperLimit}

The OpenAI API is currently disabled because the account has no available quota.

Once the API is enabled, this simulated response will be replaced by the AI-generated solution.
"""

}

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )