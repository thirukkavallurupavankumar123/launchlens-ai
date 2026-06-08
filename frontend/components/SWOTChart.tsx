"use client";

import {

  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer

} from "recharts";

type Props = {

  strengths: string[];

  weaknesses: string[];

  opportunities: string[];

  threats: string[];
};

export default function SWOTChart({

  strengths,

  weaknesses,

  opportunities,

  threats

}: Props) {

  const data = [

    {
      category: "Strengths",
      value: strengths.length
    },

    {
      category: "Weaknesses",
      value: weaknesses.length
    },

    {
      category: "Opportunities",
      value: opportunities.length
    },

    {
      category: "Threats",
      value: threats.length
    }

  ];

  return (

    <div className="bg-white p-6 rounded-xl shadow-md">

      <h2 className="text-xl font-bold mb-4">

        SWOT Overview

      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <BarChart data={data}>

          <XAxis dataKey="category" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="value" />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}
