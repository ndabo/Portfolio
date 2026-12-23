export default function Basketball() {
  return (
    <section className="bg-crimson">
      <div className="page grid gap-8 py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <h2 className="heading lg:col-span-5">Number 45 for Brown</h2>
        <div className="grid max-w-prose gap-4 text-lg leading-relaxed lg:col-span-7">
          <p>
            I have played Division I basketball since 2023. Training, travel and games take more
            than 30 hours a week, on top of two degrees.
          </p>
          <p>
            I also mentor computer science students through Mosaic+, and I speak French, Sousou,
            Malinke, Bambara and Pular.
          </p>
          <p>
            <a
              href="https://grindsession.com/news/alumni-friday-nfamara-dabo-guinea-ivy-league"
              className="inline-flex min-h-6 items-center font-medium underline decoration-2 underline-offset-4 hover:no-underline"
            >
              Read about my path from Guinea to the Ivy League
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
