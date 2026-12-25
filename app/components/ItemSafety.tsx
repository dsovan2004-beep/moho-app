import Link from 'next/link'

const link = 'font-semibold underline underline-offset-4'
export default function ItemSafety() {
  return <section className="mt-10 grid gap-4 md:grid-cols-2" aria-label="Help with lost and found items">
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="text-xl font-bold text-[#18324f]">Found something?</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>Ask the person to describe it before you hand it over. If their answer is wrong or vague, don’t.</li>
        <li>Meet in a busy public place in daylight. Never give out your home address.</li>
        <li>A package or letter for someone else: don’t open it. Give mail back to your carrier, or contact the delivery company named on the box.</li>
        <li>Worth $100 or more and you can’t find the owner? California law says to turn it over to the police or sheriff. <a href="https://california.public.law/codes/civil_code_section_2080.1" target="_blank" rel="noopener noreferrer" className={link}>Read the law ↗</a></li>
      </ul>
    </div>
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="text-xl font-bold text-[#18324f]">Lost something?</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>Lost a bank card or phone? Call your bank or phone company first, so nobody can use it.</li>
        <li>Never pay to get your item back before you see it, and never share a sign-in or verification code.</li>
        <li>Ask the police if it was turned in:
          <ul className="mt-1 space-y-1">
            <li>Tracy: <a href="tel:+12098316550" className={`${link} inline-flex min-h-11 items-center`}>209-831-6550</a></li>
            <li>Manteca property desk: <a href="tel:+12094568131" className={`${link} inline-flex min-h-11 items-center`}>209-456-8131</a></li>
            <li>Mountain House (sheriff): <a href="tel:+12094684400" className={`${link} inline-flex min-h-11 items-center`}>209-468-4400</a></li>
            <li>Lathrop: ask Lathrop Police.</li>
          </ul></li>
      </ul>
    </div>
    <p className="text-sm text-slate-600 md:col-span-2">MoHoLocal does not check who owns an item. Looking for a pet? <Link href="/lost-and-found" className={link}>See lost and found pets</Link>.</p>
  </section>
}
