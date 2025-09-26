export default function Error({ error }: { error: string | undefined }) {
  return <p className="text-red-500 mt-3 text-center">{error}</p>;
}
