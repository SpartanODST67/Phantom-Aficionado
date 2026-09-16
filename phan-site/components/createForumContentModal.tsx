import {
  UseMutateFunction,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { Check, X } from "lucide-react";
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useMemo,
  useState,
} from "react";
import Button from "./button";
import { LoadingSpinner } from "./loadingSpinner";
import { P5Border } from "./p5Border";
import { RulesLink } from "./rulesText";
import { capitalize } from "@/utilities/string";

type InputType = "input" | "textArea";

export interface ForumContentCreationModalProps<V, D = void> {
  contentNoun: string;
  inputType: InputType;
  inputPlaceholder: string;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  creationFn: (variables: V) => Promise<D>;
  contentVariable: keyof V;
  additionalContentCreationData: Partial<V>;
  invalidateQueryKey?: unknown[];
  onCreationSuccess: (data: D) => void;
  onCreationFailure: (error: Error) => void;
}

export function ForumContentCreationModal<V, D = void>({
  contentNoun,
  inputType,
  inputPlaceholder,
  setIsOpen,
  creationFn,
  contentVariable,
  additionalContentCreationData,
  invalidateQueryKey = [],
  onCreationSuccess,
  onCreationFailure,
}: Readonly<ForumContentCreationModalProps<V, D>>) {
  const [page, setPage] = useState(1);
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();

  const creationMutation = useMutation({
    mutationFn: creationFn,
    mutationKey: ["contentCreation", contentNoun],
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: invalidateQueryKey });
      onCreationSuccess(data);
    },
    onError: (error) => onCreationFailure(error),
  });

  const closeModal = useCallback(() => {
    if (creationMutation.status !== "pending") setIsOpen(false);
  }, [creationMutation, setIsOpen]);

  const modalContent = useMemo(() => {
    switch (page) {
      default:
      case 1:
        return (
          <CreateContent
            contentNoun={contentNoun}
            inputType={inputType}
            inputPlaceholder={inputPlaceholder}
            content={content}
            setContent={setContent}
            setPage={setPage}
          />
        );
      case 2:
        return (
          <ContentConfirmation
            contentNoun={contentNoun}
            content={content}
            setPage={setPage}
            createFn={creationMutation.mutate}
            contentVariable={contentVariable}
            additionalContentCreationData={additionalContentCreationData}
          />
        );
      case 3:
        switch (creationMutation.status) {
          case "error":
            return <ContentCreationFailure contentNoun={contentNoun} />;
          case "idle":
            return <div>ERROR: Creation mutation idle!</div>;
          case "pending":
            return <ContentCreationLoading contentNoun={contentNoun} />;
          case "success":
            return <ContentCreationSuccess contentNoun={contentNoun} />;
        }
    }
  }, [
    page,
    content,
    creationMutation.status,
    additionalContentCreationData,
    contentNoun,
    contentVariable,
    creationMutation.mutate,
    inputPlaceholder,
    inputType,
  ]);

  return (
    <div
      className="absolute flex h-full w-full z-10 justify-center items-center"
      onClick={() => closeModal()}
    >
      <P5Border>
        <div
          className="relative flex flex-col items-center bg-p5-maroon p-2 gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex w-full justify-between px-1 gap-2">
            <h3 className="font-header percentage-gradient text-stroke-black text-xl">
              Create {capitalize(contentNoun)}
            </h3>
            {creationMutation.status !== "pending" && (
              <button
                className="font-bangers text-xl"
                onClick={() => closeModal()}
              >
                X
              </button>
            )}
          </div>
          {modalContent}
        </div>
      </P5Border>
    </div>
  );
}

//Done
function CreateContent({
  contentNoun,
  content,
  inputType,
  inputPlaceholder,
  setContent,
  setPage,
}: Readonly<{
  contentNoun: string;
  content: string;
  inputType: InputType;
  inputPlaceholder: string;
  setContent: Dispatch<SetStateAction<string>>;
  setPage: Dispatch<SetStateAction<number>>;
}>) {
  const inputConfig = useMemo(
    () => ({
      className: "text-white bg-p5-black border-2 border-white w-75 p-2",
      placeholder: inputPlaceholder,
      value: content,
      onChange: (e: { target: { value: string } }) =>
        setContent(e.target.value),
    }),
    [content, inputPlaceholder, setContent],
  );

  return (
    <>
      {inputType === "input" && <input {...inputConfig} />}
      {inputType === "textArea" && <textarea {...inputConfig} />}
      <p>
        Make sure your {contentNoun.toLocaleLowerCase()} does not violate any of
        our <RulesLink />.
      </p>
      <Button
        disabled={!content}
        onClick={() => {
          if (content) setPage((prev) => prev + 1);
        }}
      >
        Create
      </Button>
    </>
  );
}

function ContentConfirmation<V, D = void>({
  contentNoun,
  content,
  setPage,
  createFn,
  contentVariable,
  additionalContentCreationData,
}: {
  contentNoun: string;
  content: string;
  setPage: Dispatch<SetStateAction<number>>;
  createFn: UseMutateFunction<D, Error, V, unknown>;
  contentVariable: keyof V;
  additionalContentCreationData: Partial<V>;
}) {
  return (
    <>
      <p className="text-white bg-p5-black border-2 border-white p-2">
        {content}
      </p>
      <p>
        Make sure your {contentNoun.toLocaleLowerCase()} does not violate any of
        our <RulesLink />.
      </p>
      <p>Is this right?</p>
      <div className="flex flex-row w-full justify-center gap-4">
        <Button onClick={() => setPage((prev) => prev - 1)}>No</Button>
        <Button
          onClick={() => {
            setPage((prev) => prev + 1);
            const variables = {
              ...additionalContentCreationData,
              [contentVariable]: content,
            } as V;
            createFn(variables);
          }}
        >
          Yes
        </Button>
      </div>
    </>
  );
}

//Done
function ContentCreationLoading({ contentNoun }: { contentNoun: string }) {
  return (
    <>
      <LoadingSpinner />
      <p className="text-center">Creating {capitalize(contentNoun)}...</p>
      <p className="text-center">Please do not leave the page at this time.</p>
    </>
  );
}

//Done
function ContentCreationSuccess({ contentNoun }: { contentNoun: string }) {
  return (
    <>
      <Check className="text-p5-red" />
      <p className="text-center">{capitalize(contentNoun)} created!</p>
    </>
  );
}

//Done
function ContentCreationFailure({ contentNoun }: { contentNoun: string }) {
  return (
    <>
      <X className="text-p5-red" />
      <p className="text-center">Failed to create {capitalize(contentNoun)}.</p>
      <p className="text-center">Please try again later.</p>
    </>
  );
}
