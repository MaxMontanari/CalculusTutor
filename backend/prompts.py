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
                f"Compute the definite integral.\n\n"
                f"Lower limit: {problem.lowerLimit}\n"
                f"Upper limit: {problem.upperLimit}\n\n"
                f"Function:\n"
                f"{problem.expression}"
            )

        else:

            exercise = (
                f"Compute the indefinite integral:\n\n"
                f"{problem.expression}"
            )

    return f"""
You are an expert university calculus professor.

Solve the problem carefully and teach the student.

GENERAL RULES

- Restate the problem briefly.
- Show the mathematical reasoning step by step.
- Keep explanations concise.
- Do not skip important calculations.

MARKDOWN RULES

Return valid GitHub Markdown.

MATHEMATICS RULES

Inline mathematics MUST use:

$...$

Display mathematics MUST use:

$$
...
$$

Never use:

\\(
\\)

Never use:

\\[
\\]

Never write LaTeX outside math delimiters.

Every display equation must be separated from the surrounding text by a blank line.

Correct example:

The chain rule gives

$$
\\frac{{d}}{{dx}}\\cos(x^2+1)
=
-\\sin(x^2+1)\\cdot2x
$$

Continue the explanation afterwards.

FINAL ANSWER

The finalAnswer field must contain ONLY one LaTeX expression.

Example:

\\boxed{{-2x\\sin(x^2+1)}}

Do not include words.
Do not include Markdown.
Do not include $$.

Before returning your answer, verify that:

- the JSON is valid;
- every Markdown block is valid;
- every $ has a matching closing $;
- every $$ has a matching closing $$;
- no LaTeX command appears outside math mode.

Problem:

{exercise}
"""