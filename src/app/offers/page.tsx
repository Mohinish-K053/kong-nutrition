export default function OffersPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white md:px-10 md:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-bold tracking-[0.3em] text-red-500">
          KONG NUTRITION
        </p>

        <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl uppercase md:text-7xl">
          Offers
        </h1>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          Active promotional offers will appear here when
          they are configured.
        </p>
      </div>
    </main>
  );
}