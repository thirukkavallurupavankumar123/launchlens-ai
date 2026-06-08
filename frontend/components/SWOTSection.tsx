type SWOTSectionProps = {

  strengths: string[];

  weaknesses: string[];

  opportunities: string[];

  threats: string[];
};

export default function SWOTSection({

  strengths,

  weaknesses,

  opportunities,

  threats

}: SWOTSectionProps) {

  return (

    <div className="grid md:grid-cols-2 gap-6">

      <div className="bg-green-50 rounded-xl p-6">

        <h3 className="font-bold text-xl mb-4">

          Strengths

        </h3>

        <ul className="space-y-2">

          {
            strengths.map((item, index) => (

              <li key={index}>
                • {item}
              </li>

            ))
          }

        </ul>

      </div>

      <div className="bg-red-50 rounded-xl p-6">

        <h3 className="font-bold text-xl mb-4">

          Weaknesses

        </h3>

        <ul className="space-y-2">

          {
            weaknesses.map((item, index) => (

              <li key={index}>
                • {item}
              </li>

            ))
          }

        </ul>

      </div>

      <div className="bg-blue-50 rounded-xl p-6">

        <h3 className="font-bold text-xl mb-4">

          Opportunities

        </h3>

        <ul className="space-y-2">

          {
            opportunities.map((item, index) => (

              <li key={index}>
                • {item}
              </li>

            ))
          }

        </ul>

      </div>

      <div className="bg-yellow-50 rounded-xl p-6">

        <h3 className="font-bold text-xl mb-4">

          Threats

        </h3>

        <ul className="space-y-2">

          {
            threats.map((item, index) => (

              <li key={index}>
                • {item}
              </li>

            ))
          }

        </ul>

      </div>

    </div>
  );
}
