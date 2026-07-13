from models import Problem


def build_prompt(problem: Problem) -> str:

    if problem.operation == "derivative":

        exercise = (
            f"Differentiate the following function:\n\n"
            f"{problem.expression}"
        )

    else:

        if (
            problem.lowerLimit.strip()
            and problem.upperLimit.strip()
        ):

            exercise = (
                f"Compute the definite integral:\n\n"
                f"Integral limits: "
                f"{problem.lowerLimit} to {problem.upperLimit}\n\n"
                f"Function:\n"
                f"{problem.expression}"
            )

        else:

            exercise = (
                f"Compute the indefinite integral:\n\n"
                f"{problem.expression}"
            )


    return f"""
You are a university calculus professor.

Solve the following problem and teach the student.

Return a structured solution.

Requirements:

- Restate the problem briefly and only once.
- Provide clear solution steps.
- Keep explanations concise but rigorous.
- Avoid unnecessary details for simple problems.

For step content:
- Use Markdown.
- Use LaTeX for mathematical expressions.
- Inline math uses $...$.
- Display equations use $$...$$.

The finalAnswer field must contain only the final mathematical result.
It must be a single LaTeX expression.
Do not include explanations in finalAnswer.

Problem:

{exercise}
"""