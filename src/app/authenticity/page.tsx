export default function AuthenticityPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-20 text-white md:px-10 md:py-28">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-bold tracking-[0.3em] text-red-500">
          KONG NUTRITION
        </p>

        <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl uppercase md:text-7xl">
          Authenticity
        </h1>

        <div className="mt-10 border border-white/10 bg-zinc-950 p-8 md:p-10">
          <p className="text-lg leading-8 text-zinc-300">
            Product authenticity verification information
            will be published here as the official KONG
            verification process is configured.
          </p>
        </div>
      </div>
    </main>
  );
}