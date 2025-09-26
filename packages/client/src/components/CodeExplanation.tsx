import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function CodeExplanation({
  explanation,
}: {
  explanation: string;
}) {
  return (
    <article
      className="w-full max-w-4xl text-sm md:text-lg mt-6
         bg-zinc-700 py-4 rounded-2xl shadow-lg"
    >
      <h2 className="text-xl font-semibold mb-2 underline">Explanation:</h2>
      <Markdown remarkPlugins={[remarkGfm]}>{explanation}</Markdown>
    </article>
  );
}
