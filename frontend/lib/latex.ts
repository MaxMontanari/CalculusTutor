export function formatLatex(input: string): string {

    let expression = input;

    // Mathematical functions

    expression = expression
        .replaceAll("sin", "\\sin")
        .replaceAll("cos", "\\cos")
        .replaceAll("tan", "\\tan")
        .replaceAll("asin", "\\arcsin")
        .replaceAll("acos", "\\arccos")
        .replaceAll("atan", "\\arctan")
        .replaceAll("ln", "\\ln")
        .replaceAll("log", "\\log")
        .replaceAll("pi", "\\pi")
        .replaceAll("theta", "\\theta")
        .replaceAll("alpha", "\\alpha")
        .replaceAll("beta", "\\beta")
        .replaceAll("gamma", "\\gamma")
        .replaceAll("delta", "\\delta")
        .replaceAll("epsilon", "\\epsilon")
        .replaceAll("lambda", "\\lambda")
        .replaceAll("mu", "\\mu")
        .replaceAll("sigma", "\\sigma")
        .replaceAll("omega", "\\omega");



    // sqrt(x)

    expression = expression.replace(
        /sqrt\((.*?)\)/g,
        "\\sqrt{$1}"
    );



    // abs(x)

    expression = expression.replace(
        /abs\((.*?)\)/g,
        "\\left|$1\\right|"
    );



    // Powers

    while (expression.includes("^(")) {

        const start = expression.indexOf("^(");

        const open = start + 1;

        let count = 0;

        let end = -1;

        for (let i = open; i < expression.length; i++) {

            if (expression[i] === "(")
                count++;

            if (expression[i] === ")") {

                count--;

                if (count === 0) {

                    end = i;

                    break;

                }

            }

        }

        if (end === -1)
            break;

        const inside = expression.substring(
            open + 1,
            end
        );

        expression =
            expression.substring(0, start)
            +
            "^{" + inside + "}"
            +
            expression.substring(end + 1);

    }



    // Multiplication dot

    expression = expression.replaceAll("*", "\\cdot ");



    return expression;

}



export function buildExpression(

    operation: string,

    expression: string,

    lower: string,

    upper: string

): string {

    const latex = formatLatex(expression);

    if (operation === "integrate") {

        if (!expression)
            return "\\int";

        if (lower || upper) {

            return `
                \\int_{${lower || "?"}}
                ^{${upper || "?"}}
                ${latex}
                \\,dx
            `;

        }

        return `
            \\int
            ${latex}
            \\,dx
        `;

    }



    if (!expression)
        return "\\frac{d}{dx}";



    return `
        \\frac{d}{dx}
        \\left(
        ${latex}
        \\right)
    `;

}