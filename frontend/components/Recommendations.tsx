type Props = {

  recommendations: string[];
};

export default function Recommendations({

  recommendations

}: Props) {

  return (

    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-4">

        Recommendations

      </h2>

      <ul className="space-y-3">

        {
          recommendations.map((item, index) => (

            <li key={index}>

              • {item}

            </li>

          ))
        }

      </ul>

    </div>
  );
}