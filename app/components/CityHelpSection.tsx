import type { CityHelp } from "@/lib/city-help";

const linkClass =
  "inline-flex min-h-11 items-center font-semibold text-emerald-800 underline underline-offset-4";

export default function CityHelpSection({
  city,
  help,
}: {
  city: string;
  help: CityHelp;
}) {
  return (
    <section
      id="city-help"
      aria-labelledby="city-help-heading"
      className="mt-7 scroll-mt-20 rounded-3xl border border-slate-200 bg-white p-5 sm:p-8"
    >
      <h2 id="city-help-heading" className="text-2xl font-bold text-[#18324f]">
        City services and who to call
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
        MoHoLocal is not the City of {city}. These links open the{" "}
        <a
          href={help.source}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          city’s own pages
        </a>{" "}
        or a service the city uses. Checked {help.checked}.
      </p>
      <div className="mt-6 grid gap-x-8 gap-y-7 lg:grid-cols-3">
        {help.groups.map((group) => (
          <div key={group.title} className="min-w-0">
            <h3 className="text-lg font-bold text-slate-900">{group.title}</h3>
            <ul className="mt-2 divide-y divide-slate-200">
              {group.items.map((item) => (
                <li key={item.title} className="py-2">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {item.title} ↗
                  </a>
                  <p className="pb-1 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-7 rounded-2xl bg-[#f6f3eb] p-5">
        <h3 className="text-lg font-bold text-slate-900">
          {help.phones.title}
        </h3>
        <p className="mt-2 text-slate-800">
          If someone is in danger, you smell gas or a power line is down, get to
          safety and{" "}
          <a href="tel:911" className="font-bold underline">
            call 911
          </a>{" "}
          first.
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">
          {help.phones.note}
        </p>
        <ul className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {help.phones.items.map((phone) => (
            <li key={phone.label} className="min-w-0 py-2">
              <p className="font-semibold text-slate-900">{phone.label}</p>
              <a
                href={`tel:+1${phone.number.replace(/\D/g, "")}`}
                aria-label={`${phone.label}: call ${phone.number}`}
                className={linkClass}
              >
                {phone.number}
              </a>
              {phone.note && (
                <p className="text-sm text-slate-600">{phone.note}</p>
              )}
            </li>
          ))}
        </ul>
        <a
          href={help.phones.source}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex min-h-11 items-center text-sm underline"
        >
          {help.phones.sourceLabel} ↗
        </a>
      </div>
    </section>
  );
}
