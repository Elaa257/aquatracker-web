import FakeApiLoginButtons from "./FakeApiLoginButtons";

export default function FakeApiBanner() {
  if (process.env.USE_FAKE_API !== "true") return null;

  return (
    <div className="w-full bg-yellow-400 text-yellow-900 text-xs px-4 py-2 flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="font-bold uppercase tracking-wide">⚠ Fake API</span>
      <FakeApiLoginButtons />
    </div>
  );
}
