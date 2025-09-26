import InputForm from "./InputForm";

export default function CodeEntry() {
  return (
    <div className="min-h-screen flex flex-col items-center p-6">
      <header className="w-full max-w-4xl flex items-center mb-6">
        <h1 className="text-2xl font-bold text-zinc-300">Code Explainer</h1>
      </header>
      <InputForm />
    </div>
  );
}
