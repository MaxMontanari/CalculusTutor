from fastapi import FastAPI, HTTPException

from fastapi.middleware.cors import CORSMiddleware

from models import Problem, Solution

from ai import solve_calculus_problem



app = FastAPI(
    title="AI Calculus Tutor Backend"
)



app.add_middleware(

    CORSMiddleware,

    allow_origins=[

        "http://localhost:3000"

    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],

)



@app.get("/")
def home():

    return {

        "message":
        "AI Calculus Tutor Backend is running."

    }



@app.post("/solve", response_model=Solution)
def solve(problem: Problem):

    try:

        solution = solve_calculus_problem(problem)

        return solution


    except Exception as e:

        print("\n========== ERROR ==========")

        print(str(e))

        print("===========================\n")


        raise HTTPException(

            status_code=500,

            detail=str(e)

        )