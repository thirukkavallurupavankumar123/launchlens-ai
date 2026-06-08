"use client";

import {

  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer

} from "recharts";

type Props = {

  channels: string[];
};

export default function GTMChannelsChart({

  channels

}: Props) {

  const data = channels.map(
    (channel) => ({

      name: channel,

      value: 1
    })
  );

  return (

    <div className="bg-white p-6 rounded-xl shadow-md">

      <h2 className="text-xl font-bold mb-4">

        GTM Channels

      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <PieChart>

          <Pie

            data={data}

            dataKey="value"

            nameKey="name"

            outerRadius={100}

          />

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}