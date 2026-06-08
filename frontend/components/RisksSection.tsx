type Props = {

  risks: string[];
};

export default function RisksSection({

  risks

}: Props) {

  return (

    <div className="bg-red-50 rounded-xl p-6 shadow-md">

      <h2 className="text-2xl font-bold mb-4">

        Risks

      </h2>

      <ul className="space-y-3">

        {
          risks.map((risk, index) => (

            <li key={index}>

              ⚠️ {risk}

            </li>

          ))
        }

      </ul>

    </div>
  );
}