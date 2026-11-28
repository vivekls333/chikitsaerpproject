import { Reveal } from "@/components/fx/Reveal";
import type { HomePage } from "@/lib/content/types";
import { appointment, calendar } from "@/content/mocks/home";
import { SectionHead } from "./parts";
import { AppointmentStepper } from "./Steppers";

const EVENT_CLASS = { visit: "ev-visit", new: "ev-new", block: "ev-block", off: "ev-off" } as const;

/** §6.8 Appointments & queues — interactive lifecycle stepper + doctor's week calendar. */
export function AppointmentsSection({ data }: { data: HomePage["appointments"] }) {
  const c = calendar;
  return (
    <section id="appointments" aria-labelledby="appointments-title" className="section-pad">
      <div className="wrap">
        <SectionHead data={data} id="appointments-title" className="max-w-[720px]" />
        <Reveal variant="zoomTilt" amount={0.15} className="mt-11 grid gap-5 wide:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div className="glass mock">
            <AppointmentStepper id={appointment.id} stages={appointment.stages} defaultStage={appointment.defaultStage} />
          </div>
          <div
            className="glass mock"
            role="img"
            aria-label="Sample week calendar for Dr. Mehta: appointments Monday to Friday, on leave Wednesday."
          >
            <div aria-hidden>
              <div className="mb-3.5 flex items-center justify-between">
                <span className="label-mono">{c.title}</span>
                <span className="small">{c.note}</span>
              </div>
              <div className="cal">
                <span />
                {c.days.map((d) => (
                  <span key={d} className="hd">
                    {d}
                  </span>
                ))}
                {c.hours.map((h, i) => (
                  <span key={h} className="hr" style={{ gridColumn: 1, gridRow: i + 2 }}>
                    {h}
                  </span>
                ))}
                {c.events.map((e) => (
                  <div
                    key={`${e.day}-${e.start}`}
                    className={`ev ${EVENT_CLASS[e.kind]}`}
                    style={{ gridColumn: e.day + 2, gridRow: `${e.start + 2} / span ${e.span}` }}
                  >
                    {e.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
