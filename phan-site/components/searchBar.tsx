"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { P5Border } from "./p5Border";
import { ChangeEvent, SubmitEvent, useCallback, useState } from "react";

export function SearchBar() {
  const router = useRouter();
  const params = useSearchParams();
  const search = params.get("search") ?? "";
  const [value, setValue] = useState(search);

  const onChange = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
    setValue(e.target.value);

  const onSubmit = useCallback(
    (e: SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      e.stopPropagation();
      const searchParams = new URLSearchParams(params);

      if (!value) {
        searchParams.delete("search");
        router.replace(`/forum?${searchParams.toString()}`);
        return;
      }
      searchParams.set("search", value);

      console.log(`/forum?${searchParams.toString()}`);
      router.replace(`/forum?${searchParams.toString()}`);
    },
    [value, router, params],
  );

  return (
    <div className="flex flex-col w-full justify-start">
      {search && (
        <button
          onClick={() => {
            const searchParams = new URLSearchParams(params);
            searchParams.delete("search");
            router.replace(`/forum?${searchParams.toString()}`);
          }}
          className="bg-none w-fit text-cyan-400 underline"
        >
          Clear search
        </button>
      )}
      <P5Border className="w-full p-1">
        <form onSubmit={onSubmit}>
          <input
            className="bg-p5-black px-2 w-full"
            placeholder="Search for a topic..."
            value={value}
            onChange={onChange}
          />
        </form>
      </P5Border>
    </div>
  );
}
