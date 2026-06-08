type Props = {

  startupName: string;

  industry: string;
};

export default function DashboardHeader({

  startupName,

  industry

}: Props) {

  return (

    <div className="bg-white rounded-xl p-6 shadow-md">

      <h1 className="text-4xl font-bold">

        {startupName}

      </h1>

      <p className="text-gray-500 mt-2">

        {industry}

      </p>

    </div>
  );
}