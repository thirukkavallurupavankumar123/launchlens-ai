type Props = {

  findings: string[];
};

export default function KeyFindings({

  findings

}: Props) {

  return (

    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-4">

        Key Findings

      </h2>

      <ul className="space-y-3">

        {
          findings.map((item, index) => (

            <li key={index}>

              • {item}

            </li>

          ))
        }

      </ul>

    </div>
  );
}