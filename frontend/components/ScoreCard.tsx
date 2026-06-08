type ScoreCardProps = {

  score: number;
};

export default function ScoreCard({

  score

}: ScoreCardProps) {

  return (

    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-xl font-bold">

        Startup Score

      </h2>

      <div className="mt-4 text-5xl font-bold">

        {score}/10

      </div>

    </div>
  );
}