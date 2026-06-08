type Props = {

  channels: string[];

  launchStrategy: string;

  acquisitionStrategy: string;

  pricingRecommendation: string;
};

export default function GTMSection({

  channels,

  launchStrategy,

  acquisitionStrategy,

  pricingRecommendation

}: Props) {

  return (

    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-4">

        Go To Market Strategy

      </h2>

      <div className="space-y-4">

        <div>

          <h3 className="font-semibold">
            Channels
          </h3>

          <ul className="list-disc ml-5">

            {
              channels.map((channel, index) => (

                <li key={index}>
                  {channel}
                </li>

              ))
            }

          </ul>

        </div>

        <div>

          <h3 className="font-semibold">

            Launch Strategy

          </h3>

          <p>{launchStrategy}</p>

        </div>

        <div>

          <h3 className="font-semibold">

            Acquisition Strategy

          </h3>

          <p>{acquisitionStrategy}</p>

        </div>

        <div>

          <h3 className="font-semibold">

            Pricing Recommendation

          </h3>

          <p>{pricingRecommendation}</p>

        </div>

      </div>

    </div>
  );
}
