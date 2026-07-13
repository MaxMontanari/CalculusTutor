from pydantic import BaseModel


# -----------------------------
# Incoming request
# -----------------------------

class Problem(BaseModel):

    operation: str

    expression: str

    lowerLimit: str = ""

    upperLimit: str = ""


# -----------------------------
# AI response
# -----------------------------

class SolutionStep(BaseModel):

    title: str

    content: str


class Solution(BaseModel):

    problem: str

    steps: list[SolutionStep]

    finalAnswer: str