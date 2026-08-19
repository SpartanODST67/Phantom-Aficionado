"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { P5Border } from "./p5Border";
import { ChangeEvent, SubmitEvent, useCallback, useState } from "react";

export function SearchBar() {
  const router = useRouter();
  const params = useSearchParams();
  const search = params.get("search") ?? undefined;
  const [value, setValue] = useState(search);

  const onChange = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
    setValue(e.target.value);

  const onSubmit = useCallback(
    (e: SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!value) {
        router.replace("/forum");
        return;
      }

      console.log(`/forum?search=${encodeURIComponent(value)}`);
      router.replace(`/forum?search=${encodeURIComponent(value)}`);
    },
    [value],
  );

  return (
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
  );
}
