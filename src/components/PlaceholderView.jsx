import React from "react";

export default function PlaceholderView({ data }) {
  if (!data) return null;

  return (
    <section>
      <h1 className="m-0 text-[#193653] text-[25px] md:text-[30px] font-bold tracking-[-0.7px]">
        {data.title}
      </h1>
      <p className="mt-1.5 mb-0 text-[#657582] text-sm">{data.subtitle}</p>
      <article className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-5 mt-5 text-sm">
        {data.content}
      </article>
    </section>
  );
}
