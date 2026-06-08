type Props = {

  marketSize: string;

  growthRate: string;

  opportunityScore: number;

  targetAudienceFit: string;
};

export default function MarketAnalysisCard({

  marketSize,

  growthRate,

  opportunityScore,

  targetAudienceFit

}: Props) {

  return (

    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-6">

        Market Analysis

      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        <div className="border rounded p-4">

          <h3 className="text-gray-500">

            Market Size

          </h3>

          <p className="text-xl font-bold">

            {marketSize}

          </p>

        </div>

        <div className="border rounded p-4">

          <h3 className="text-gray-500">

            Growth Rate

          </h3>

          <p className="text-xl font-bold">

            {growthRate}

          </p>

        </div>

        <div className="border rounded p-4">

          <h3 className="text-gray-500">

            Opportunity Score

          </h3>

          <p className="text-xl font-bold">

            {opportunityScore}

          </p>

        </div>

        <div className="border rounded p-4">

          <h3 className="text-gray-500">

            Audience Fit

          </h3>

          <p className="text-xl font-bold">

            {targetAudienceFit}

          </p>

        </div>

      </div>

    </div>
  );
}