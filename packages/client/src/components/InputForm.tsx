import { useActionState } from "react";
import { explainCode } from "@/actions";
import { options } from "./data";
import CodeExplanation from "./CodeExplanation";
import Error from "./Error";

export default function InputForm() {
  const [formState, formAction, isPending] = useActionState(explainCode, null);

  return (
    <div className="w-full max-w-4xl bg-zinc-700 p-6 rounded-2xl shadow-lg text-zinc-300">
      <form
        action={formAction}
        className="space-y-4 flex flex-col justify-center md:text-2xl"
      >
        <fieldset className="fieldset">
          <legend className="fieldset-legend text-xl md:text-2xl">
            Languages
          </legend>
          <select
            name="language"
            defaultValue="pick a language"
            className="select w-full"
          >
            <option disabled={true}>pick a language</option>
            {options.map((option) => {
              return (
                <option key={option.id} value={option.value}>
                  {option.value}
                </option>
              );
            })}
          </select>
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend text-xl md:text-2xl">
            Your code
          </legend>
          <textarea
            name="code"
            className="textarea h-40 w-full"
            placeholder="your code..."
          ></textarea>
        </fieldset>
        <button type="submit" disabled={isPending} className="btn btn-success">
          {isPending ? "Proccessing..." : "Explain"}
        </button>
      </form>
      {isPending ? (
        <p className="bg-zinc-700 my-3 w-64 p-2 rounded-sm">Thiknig...</p>
      ) : formState?.success ? (
        <CodeExplanation explanation={formState?.data.explanation} />
      ) : (
        <Error error={formState?.error} />
      )}
    </div>
  );
}

const numbers = [2, 4, 5, 6];

const numSum = numbers.reduce((acc, curr) => acc + curr, 0);

console.log(numSum);
