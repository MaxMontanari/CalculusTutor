interface Props {

    answer: string;

}


export default function SolutionPanel({

    answer

}: Props) {


    return (

        <section className="mt-10">


            <h2

                className="
                    text-2xl
                    font-bold
                    mb-4
                    text-white
                "

            >

                Solution

            </h2>



            <div

                className="
                    min-h-72
                    rounded-xl
                    bg-zinc-800
                    border
                    border-zinc-700
                    p-6
                    text-zinc-200
                    whitespace-pre-wrap
                "

            >

                {

                    answer ||

                    "Your AI solution will appear here."

                }


            </div>


        </section>

    );

}