type Competitor = {

  name: string;

  competitor_type: string;

  strength: string;

  weakness: string;
};

type Props = {

  competitors: Competitor[];
};

export default function CompetitorTable({

  competitors

}: Props) {

  return (

    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-4">

        Competitor Analysis

      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border">

          <thead>

            <tr className="bg-gray-100">

              <th className="border p-3">Name</th>

              <th className="border p-3">Type</th>

              <th className="border p-3">Strength</th>

              <th className="border p-3">Weakness</th>

            </tr>

          </thead>

          <tbody>

            {
              competitors.map((competitor, index) => (

                <tr key={index}>

                  <td className="border p-3">
                    {competitor.name}
                  </td>

                  <td className="border p-3">
                    {competitor.competitor_type}
                  </td>

                  <td className="border p-3">
                    {competitor.strength}
                  </td>

                  <td className="border p-3">
                    {competitor.weakness}
                  </td>

                </tr>

              ))
            }

          </tbody>

        </table>

      </div>

    </div>
  );
}