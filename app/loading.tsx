export default function RootLoading() {
  return (
    <div className="container-shell py-24">
      <div className="glass-panel rounded-[2rem] p-8">
        <div className="h-4 w-32 animate-pulse rounded-full bg-white/10" />
        <div className="mt-6 h-10 w-3/4 animate-pulse rounded-2xl bg-white/10" />
        <div className="mt-4 h-5 w-2/3 animate-pulse rounded-full bg-white/8" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-52 animate-pulse rounded-[1.5rem] border border-white/8 bg-white/6"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
