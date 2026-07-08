export function convertToLatex(expression: string) {

    let latex = expression;


    // Powers:
    // x^(2x) -> x^{2x}

    latex = latex.replace(
        /\^\((.*?)\)/g,
        "^{$1}"
    );


    // Square root:
    // sqrt(x) -> \sqrt{x}

    latex = latex.replace(
        /sqrt\((.*?)\)/g,
        "\\sqrt{$1}"
    );


    // Trigonometric functions

    latex = latex.replace(
        /sin\(/g,
        "\\sin("
    );


    latex = latex.replace(
        /cos\(/g,
        "\\cos("
    );


    latex = latex.replace(
        /tan\(/g,
        "\\tan("
    );


    // pi

    latex = latex.replace(
        /pi/g,
        "\\pi"
    );


    return latex;

}