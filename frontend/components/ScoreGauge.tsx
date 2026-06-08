"use client";

type Props = {
  score: number;
};

export default function ScoreGauge({
  score
}: Props) {

  const color =
    score >= 8
      ? "text-green-600"
      : score >= 6
      ? "text-yellow-600"
      : "text-red-600";

  return (

    <div className="bg-white p-6 rounded-xl shadow-md">

      <h2 className="text-xl font-bold mb-4">
        Startup Potential Score
      </h2>

      <div
        className={`text-6xl font-bold ${color}`}
      >
        {score}
      </div>

      <p className="mt-2 text-gray-500">
        out of 10
      </p>

    </div>
  );
}