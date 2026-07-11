export interface SolutionStep {

    title: string;

    content: string;

}

export interface Solution {

    problem: string;

    steps: SolutionStep[];

    finalAnswer: string;

}