export default function Home() {
  const foundations = [
    {
      title: "Autonomy",
      description:
        "Agents observe their environment, plan a sequence of actions, and execute them without constant human supervision.",
    },
    {
      title: "Memory & Learning",
      description:
        "Structured memories let agents recall past context, adapt strategies, and improve results over time.",
    },
    {
      title: "Tools & Actions",
      description:
        "Agents augment reasoning with tools such as APIs, code interpreters, and databases to complete goals.",
    },
    {
      title: "Goals & Feedback",
      description:
        "They pursue explicit objectives and monitor feedback signals to course-correct toward better outcomes.",
    },
  ];

  const lifecycle = [
    {
      phase: "Perceive",
      detail:
        "Ingests prompts, sensor feeds, or application state to build an up-to-date understanding of the world.",
    },
    {
      phase: "Reason",
      detail:
        "Chooses strategies via chain-of-thought reasoning, planners, or decision policies tuned to the task.",
    },
    {
      phase: "Act",
      detail:
        "Calls tools, executes workflows, or collaborates with humans to move the task forward.",
    },
    {
      phase: "Reflect",
      detail:
        "Logs outcomes, critiques its own work, and stores insights for future iterations.",
    },
  ];

  const useCases = [
    {
      label: "Productivity copilots",
      description:
        "Automate writing, research, and meeting prep with contextual knowledge and document actions.",
    },
    {
      label: "Customer support",
      description:
        "Resolve tickets by triaging issues, querying knowledge bases, and escalating edge cases to humans.",
    },
    {
      label: "DevOps & operations",
      description:
        "Monitor systems, trigger runbooks, and deploy fixes based on telemetry and policy constraints.",
    },
    {
      label: "Data workflows",
      description:
        "Clean datasets, run analyses, and publish dashboards on a schedule using natural language instructions.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-24 sm:px-12 lg:px-16">
        <header className="flex flex-col gap-6 text-center sm:gap-8 sm:text-left">
          <span className="inline-flex items-center justify-center gap-2 self-center rounded-full border border-teal-500/40 bg-teal-500/10 px-4 py-1 text-sm font-medium text-teal-300 sm:self-start">
            Understanding AI Agents
          </span>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            An AI agent is software that can perceive, reason, and act toward a
            goal with minimal human supervision.
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-300">
            Modern agents pair large language models with planning, memory, and
            tool integrations. They transform natural-language instructions into
            coordinated actions that solve open-ended problems across digital
            environments.
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2">
          {foundations.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-[0_20px_60px_-25px_rgba(15,118,110,0.6)] backdrop-blur-sm transition hover:border-teal-400/50 hover:shadow-[0_20px_60px_-15px_rgba(45,212,191,0.5)]"
            >
              <h2 className="text-xl font-semibold text-teal-200">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-200/80">
                {item.description}
              </p>
            </article>
          ))}
        </section>

        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-6 rounded-3xl border border-white/5 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold text-slate-100">
              Core lifecycle
            </h2>
            <p className="text-sm leading-6 text-slate-300">
              Agents loop through a perception-reasoning-action cycle. Each step
              can be enhanced with domain-specific data, domain rules, and human
              oversight to keep work aligned with policy.
            </p>
            <ul className="flex flex-col gap-4">
              {lifecycle.map((step, index) => (
                <li
                  key={step.phase}
                  className="rounded-2xl border border-teal-400/30 bg-slate-900/70 p-5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm font-semibold uppercase tracking-[0.15em] text-teal-200/70">
                      Step {index + 1}
                    </span>
                    <span className="text-base font-medium text-slate-200">
                      {step.phase}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300/80">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6 rounded-3xl border border-white/5 bg-gradient-to-br from-slate-800/80 via-slate-900/80 to-slate-950/80 p-8">
            <h2 className="text-2xl font-semibold text-slate-100">
              Why they matter
            </h2>
            <p className="text-sm leading-6 text-slate-300">
              AI agents extend language models from chat interfaces to outcomes.
              They reduce busywork, respond faster than humans, and unlock
              24&#x2F;7 operations while keeping humans in the loop for
              oversight.
            </p>
            <ul className="flex flex-col gap-4 text-sm text-slate-200/80">
              <li className="rounded-xl border border-white/5 bg-white/5 p-4">
                Reliable orchestration with guardrails that enforce business
                rules.
              </li>
              <li className="rounded-xl border border-white/5 bg-white/5 p-4">
                Scalable workflows that handle high-volume tasks consistently.
              </li>
              <li className="rounded-xl border border-white/5 bg-white/5 p-4">
                Continuous learning loops that capture institutional knowledge.
              </li>
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-white/5 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-slate-100">
            Practical applications
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            These examples show how teams combine reasoning models, structured
            knowledge, and integrations to deliver measurable value.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {useCases.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-3 rounded-2xl border border-teal-400/20 bg-slate-900/70 p-6"
              >
                <h3 className="text-lg font-semibold text-teal-200">
                  {item.label}
                </h3>
                <p className="text-sm leading-6 text-slate-300/90">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto flex max-w-4xl flex-col gap-6 text-center">
          <h2 className="text-2xl font-semibold text-slate-100">
            Building your own agent
          </h2>
          <p className="text-sm leading-6 text-slate-300">
            Start with a clear goal, map the tools required for each sub-task,
            and implement safeguards such as authorization checks, rate limits,
            and human approvals. Blend fast heuristics with deeper reasoning to
            keep latency low while preserving quality.
          </p>
          <p className="text-sm leading-6 text-slate-300/80">
            Whether you are orchestrating customer conversations, automating
            operations, or exploring research, AI agents translate intent into
            outcomes—turning static models into collaborative digital teammates.
          </p>
        </section>
      </div>
    </div>
  );
}
