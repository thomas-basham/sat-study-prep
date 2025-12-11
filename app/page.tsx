type ModuleProgress = {
  name: string;
  progress: number;
  trend: string;
  color: string;
};

type Task = {
  title: string;
  detail: string;
  status: "done" | "upcoming";
  time: string;
};

type Practice = {
  label: string;
  value: string;
  delta: string;
  hint: string;
};

type ScheduleItem = {
  day: string;
  focus: string;
  duration: string;
  note: string;
};

const modules: ModuleProgress[] = [
  {
    name: "Reading & Writing",
    progress: 64,
    trend: "+6% vs last week",
    color: "from-sky-500 to-cyan-400",
  },
  {
    name: "Math",
    progress: 52,
    trend: "+3% vs last week",
    color: "from-amber-500 to-orange-400",
  },
  {
    name: "Strategies",
    progress: 43,
    trend: "Revisit guessing, pacing",
    color: "from-emerald-500 to-lime-400",
  },
];

const tasks: Task[] = [
  {
    title: "Timed reading set",
    detail: "3 passages • 32 min • aim for 80% accuracy",
    status: "upcoming",
    time: "Next",
  },
  {
    title: "10 math drill cards",
    detail: "Heart of Algebra • 12 min • focus on linear systems",
    status: "upcoming",
    time: "After",
  },
  {
    title: "Review yesterday's errors",
    detail: "Tag careless vs concept misses • 15 min",
    status: "done",
    time: "Completed",
  },
];

const practice: Practice[] = [
  {
    label: "Practice Test 4",
    value: "1370",
    delta: "+40 vs last",
    hint: "Math pacing improved; keep warm-ups under 4 minutes.",
  },
  {
    label: "Accuracy (last 7 days)",
    value: "82%",
    delta: "+5%",
    hint: "Most misses: transitions, quadratic word problems.",
  },
  {
    label: "Streak",
    value: "8 days",
    delta: "On track",
    hint: "Protect weekends with two 20-min blocks.",
  },
];

const schedule: ScheduleItem[] = [
  {
    day: "Tue",
    focus: "Math mixed drill + pacing",
    duration: "35 min",
    note: "Try the 60-sec / 90-sec timer split.",
  },
  {
    day: "Wed",
    focus: "Reading transitions + grammar fixes",
    duration: "30 min",
    note: "Redo misses from PT4, tag patterns.",
  },
  {
    day: "Thu",
    focus: "Mini practice test (sections 1-2)",
    duration: "45 min",
    note: "Simulate breaks; note energy dips.",
  },
  {
    day: "Sat",
    focus: "Full-length practice",
    duration: "2 hrs",
    note: "Start at test time; wearables off.",
  },
  {
    day: "Sun",
    focus: "Light review + flashcards",
    duration: "20 min",
    note: "Lock in formulas & grammar checklists.",
  },
];

const focusAreas = [
  "Transitions between ideas",
  "Rational equations",
  "Function growth",
  "Context clues",
  "Precision in grammar",
  "Systems of equations",
];

const skills = [
  { title: "Reading", stat: "23/36 lessons", mood: "Steady pace" },
  { title: "Writing", stat: "18/30 drills", mood: "Watch for comma splices" },
  { title: "Math", stat: "26/40 lessons", mood: "Improve calculator fluency" },
];

function ProgressBar({
  value,
  color,
}: {
  value: number;
  color: string;
}) {
  return (
    <div className="h-2.5 w-full rounded-full bg-white/40">
      <div
        className={`h-full rounded-full bg-gradient-to-r ${color}`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-900 text-slate-100">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-sky-500/25 blur-3xl" />
        <div className="absolute right-0 top-48 h-80 w-80 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#0b1834,_transparent_45%)] opacity-60" />
      </div>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 lg:gap-8 lg:py-14">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
              Achievable SAT • Midpoint check
            </p>
            <h1 className="mt-1 text-3xl font-semibold leading-tight text-white lg:text-4xl">
              Hey Maya, you are halfway there. Let&apos;s lock in a 1450+.
            </h1>
            <p className="mt-2 text-slate-300">
              Based on your last 7 days, you&apos;re trending toward 1410-1460.
              Stay on plan for two more weeks to make the leap.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:shadow-xl">
              Start study session
            </button>
            <button className="rounded-full border border-white/30 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10">
              Adjust plan
            </button>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-5">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur md:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm text-slate-300">Overall progress</p>
                <h2 className="text-4xl font-semibold text-white">58%</h2>
                <p className="text-sm text-emerald-300">
                  +9% vs two weeks ago
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 px-4 py-3 text-right">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                  Target
                </p>
                <p className="text-xl font-semibold text-white">1450+</p>
                <p className="text-xs text-slate-300">Test date: Nov 16</p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {skills.map((skill) => (
                <div
                  key={skill.title}
                  className="rounded-2xl bg-white/5 px-4 py-3"
                >
                  <p className="text-sm text-slate-200">{skill.title}</p>
                  <p className="text-lg font-semibold text-white">
                    {skill.stat}
                  </p>
                  <p className="text-xs text-slate-300">{skill.mood}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {modules.map((module) => (
                <div
                  key={module.name}
                  className="rounded-2xl bg-white/5 p-4 shadow-inner shadow-slate-900/40"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white">
                      {module.name}
                    </p>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">
                      {module.trend}
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm text-slate-200">
                      <span>{module.progress}% complete</span>
                      <span>Goal: 85%</span>
                    </div>
                    <div className="mt-2">
                      <ProgressBar value={module.progress} color={module.color} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur md:col-span-2">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-300">Today</p>
                <h3 className="text-2xl font-semibold text-white">
                  Focus blocks
                </h3>
              </div>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                65 min planned
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.title}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div
                    className={`mt-1 h-6 w-6 shrink-0 rounded-full border ${
                      task.status === "done"
                        ? "border-emerald-300 bg-emerald-400/30"
                        : "border-white/30"
                    }`}
                  >
                    {task.status === "done" && (
                      <div className="mx-auto mt-[5px] h-2 w-2 rounded-full bg-emerald-900" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                      {task.time}
                    </p>
                    <p className="text-base font-semibold text-white">
                      {task.title}
                    </p>
                    <p className="text-sm text-slate-200">{task.detail}</p>
                  </div>
                  <button className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/10">
                    Jump in
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                  Practice pulse
                </p>
                <h3 className="text-2xl font-semibold text-white">
                  Recent results
                </h3>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">
                Last 7 days
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {practice.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/5 px-4 py-3 shadow-inner shadow-slate-900/40"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                    {item.label}
                  </p>
                  <p className="text-2xl font-semibold text-white">
                    {item.value}
                  </p>
                  <p className="text-xs text-emerald-200">{item.delta}</p>
                  <p className="mt-1 text-xs text-slate-200">{item.hint}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-gradient-to-r from-emerald-400/20 via-sky-400/20 to-white/10 px-4 py-3 text-sm text-slate-100">
              Next check-in: Take mini test after Thursday&apos;s drill. Upload
              pacing notes so we can spot energy dips.
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                  Weak spots
                </p>
                <h3 className="text-2xl font-semibold text-white">
                  Drill these next
                </h3>
              </div>
              <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200">
                High impact
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {focusAreas.map((area) => (
                <div
                  key={area}
                  className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                >
                  {area}
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
              Tip: add 30-sec pause after each error to note the trigger
              (careless, concept, or pacing). Aim for &lt;20% careless rate.
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-300">
                  Week ahead
                </p>
                <h3 className="text-2xl font-semibold text-white">
                  Micro schedule
                </h3>
              </div>
              <button className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/10">
                Export
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {schedule.map((item) => (
                <div
                  key={item.day + item.focus}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                        {item.day}
                      </div>
                      <p className="text-sm font-semibold text-white">
                        {item.focus}
                      </p>
                    </div>
                    <span className="text-xs text-slate-200">
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-200">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
