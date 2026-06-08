type Props = {

  verdict: string;
};

export default function VerdictCard({

  verdict

}: Props) {

  return (

    <div className="bg-indigo-50 rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-4">

        Final Verdict

      </h2>

      <p className="leading-7">

        {verdict}

      </p>

    </div>
  );
}