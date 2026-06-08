type ExecutiveSummaryProps = {

  summary: string;
};

export default function ExecutiveSummary({

  summary

}: ExecutiveSummaryProps) {

  return (

    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-4">

        Executive Summary

      </h2>

      <p className="leading-7 text-gray-700">

        {summary}

      </p>

    </div>
  );
}
