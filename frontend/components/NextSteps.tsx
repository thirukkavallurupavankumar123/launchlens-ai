type Props = {

  nextSteps: string[];
};

export default function NextSteps({

  nextSteps

}: Props) {

  return (

    <div className="bg-green-50 rounded-xl p-6 shadow-md">

      <h2 className="text-2xl font-bold mb-4">

        Recommended Next Steps

      </h2>

      <ul className="space-y-3">

        {
          nextSteps.map((step, index) => (

            <li key={index}>

              ✅ {step}

            </li>

          ))
        }

      </ul>

    </div>
  );
}