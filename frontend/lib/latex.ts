function convertParentheses(expression: string) {

    let result = "";

    let i = 0;


    while(i < expression.length) {


        if(expression[i] === "^" && expression[i+1] === "(") {


            let start = i + 2;

            let depth = 1;

            let end = start;



            while(end < expression.length && depth > 0) {


                if(expression[end] === "(")
                    depth++;


                if(expression[end] === ")")
                    depth--;


                end++;

            }



            const content =
                expression.substring(
                    start,
                    end-1
                );



            result +=
                "^{" +
                convertParentheses(content) +
                "}";


            i = end;


        }

        else {


            result += expression[i];

            i++;

        }

    }


    return result;

}



function convertFunctions(expression:string){


    let result = expression;


    result =
        result.replace(
            /sqrt\((.*?)\)/g,
            "\\sqrt{$1}"
        );


    result =
        result.replace(
            /sin\(/g,
            "\\sin("
        );


    result =
        result.replace(
            /cos\(/g,
            "\\cos("
        );


    result =
        result.replace(
            /tan\(/g,
            "\\tan("
        );


    result =
        result.replace(
            /pi/g,
            "\\pi"
        );

    result =
        result.replace(
            /frac\((.*?)\)\((.*?)\)/g,
            "\\frac{$1}{$2}"
        );


    return result;

}



export function convertToLatex(expression:string){


    let latex =
        convertParentheses(expression);


    latex =
        convertFunctions(latex);


    return latex;

}