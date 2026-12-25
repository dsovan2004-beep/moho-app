import { RELAUNCH_CITY_NAMES } from './cities'

export type FreeHelpCity = (typeof RELAUNCH_CITY_NAMES)[number]
export type FreeHelpPlace = {
  name: string
  what: string
  who: string
  when: string
  bring?: string
  address?: string
  sites?: { name: string; address: string; when: string }[]
  phone?: string
  // The organization's or agency's own page. Never a third-party pantry list.
  source: string
  sourceLabel: string
  // Set only when the copy of the page we read was older than FREE_HELP_CHECKED.
  checked?: string
  // Cities this is in or close enough to use, and that its own rules do not exclude.
  cities: readonly FreeHelpCity[]
}
export type FreeHelpGroup = { key: string; title: string; intro: string; places: FreeHelpPlace[] }

// Pacific date on which every place below was read on its source page, unless it has its own date.
export const FREE_HELP_CHECKED = 'December 25, 2026'

const ALL = RELAUNCH_CITY_NAMES
const TRACY_SIDE: readonly FreeHelpCity[] = ['Tracy', 'Mountain House']
const MANTECA_SIDE: readonly FreeHelpCity[] = ['Manteca', 'Lathrop']

// People in need plan their day around this page. Say "call" when a source gives no hours or rules;
// never fill the gap from a directory. Notes: docs/research/free-help-2026-12-25.md.
export const FREE_HELP: FreeHelpGroup[] = [
  {
    key: 'food',
    title: 'Food today or this month',
    intro: 'Food can run out before closing time, so go early if you can.',
    places: [
      {
        name: 'Tracy Interfaith Ministries',
        what: 'A box of groceries once a week, usually with meat, milk, eggs, beans, rice and bread.',
        who: 'Low-income households inside the Tracy or Lammersville school district boundaries, which includes Mountain House. You do not need to be a citizen.',
        when: 'Monday to Thursday, 10 AM to 2 PM. First visit: sign up in person by 1:30 PM, no appointment.',
        bring: 'ID for everyone at home, including children, proof of income, and a bill or other proof of address. With no income, you sign a statement instead.',
        address: '311 W Grant Line Rd, Tracy',
        phone: '209-836-5424',
        source: 'https://tracyinterfaith.org/get-services/',
        sourceLabel: 'Tracy Interfaith: get help',
        cities: TRACY_SIDE,
      },
      {
        name: 'Food For You, San Joaquin County',
        what: 'Free groceries handed out once a month at each site.',
        who: 'San Joaquin County residents under the income limit. You sign a form saying you qualify; no proof of income is needed. Ask which site covers your ZIP code.',
        when: 'Once a month at each site below.',
        bring: 'Your own bag or box.',
        sites: [
          { name: 'Larch Clover Community Center', address: '11157 W Larch Rd, Tracy', when: 'Third Thursday, 9 AM to 1 PM' },
          { name: 'Tracy Interfaith Ministries', address: '311 W Grant Line Rd, Tracy', when: 'First Thursday, 11 AM to 1 PM' },
          { name: 'Lathrop Senior Center', address: '15707 E 5th St, Lathrop', when: 'Third Thursday, 9 to 11 AM' },
          { name: 'Calvary Community Church', address: '815 W Lathrop Rd, Manteca', when: 'Third Thursday, 9 to 11 AM' },
          { name: 'Support Life Foundation', address: '1058 Union Rd, Manteca', when: 'Third Friday, 11 AM to 1 PM' },
        ],
        phone: '209-953-3663',
        source: 'https://www.sjcfoodforyou.org/Find-Food',
        sourceLabel: 'County list of sites',
        cities: ALL,
      },
      {
        name: 'Calvary Community Church, Living Well',
        what: 'Food handed out every week after the church’s Bible study.',
        who: 'The church’s page does not list any rules. Call to ask.',
        when: 'Wednesdays, 10:30 AM to 12 PM.',
        address: '815 W Lathrop Rd, Manteca',
        phone: '209-239-1345',
        source: 'https://calvarymanteca.org/living-well',
        sourceLabel: 'Calvary: Living Well',
        cities: MANTECA_SIDE,
      },
      {
        name: 'St. Paul’s Food Pantry',
        what: 'Groceries loaded into your car. They also deliver to seniors and people who can’t get out.',
        who: 'Individuals and families short on food. Call to ask what to bring.',
        when: 'Last Saturday of the month, 9 to 11 AM. Enter the car line from Powers Avenue.',
        address: '910 E North St, Manteca',
        phone: '209-823-7154',
        source: 'https://www.stpaulsmanteca.org/food-pantry',
        sourceLabel: 'St. Paul’s: food pantry',
        cities: MANTECA_SIDE,
      },
      {
        name: 'Crossroads Grace Community Church',
        what: 'Fresh groceries from the Second Harvest food truck.',
        who: 'Families in need. Call to ask about any other rules.',
        when: 'First Friday of the month. Call for the time.',
        address: '1505 Moffat Blvd, Manteca',
        phone: '209-239-5566',
        source: 'https://crossroadsgrace.org/home/outreach/',
        sourceLabel: 'Crossroads: outreach',
        cities: ['Manteca'],
      },
      {
        name: 'Meals listed by Tracy Community Connections Center',
        what: 'Meals at churches around Tracy on most days.',
        who: 'The center serves people without a home in Tracy and the county. Its page lists no rules for these meals, so call if you are unsure.',
        when: 'Different place each day:',
        sites: [
          { name: 'New Heart Church', address: '1647 Bessie Ave, Tracy', when: 'Mondays, 3 to 4:30 PM' },
          { name: 'Redemption Road Church', address: '72 E Grant Line Rd, Tracy', when: 'Tuesdays, 6 PM' },
          { name: 'Guadalupe Center', address: '126 W 1st St, Tracy', when: 'Wednesdays, 4 PM' },
          { name: 'Grace Church', address: '1330 N Tracy Blvd, Tracy', when: 'Thursdays, 4:30 PM' },
          { name: 'Good Shepherd Church', address: '306 W Eaton Ave, Tracy', when: 'Fridays, 4:30 PM' },
          { name: 'Seventh-day Adventist Church', address: '2025 Holly Dr, Tracy', when: 'First and third Sundays, 8:30 AM' },
        ],
        phone: '209-407-9649',
        source: 'https://tracyccc.org/get-help/',
        sourceLabel: 'Tracy Community Connections: get help',
        cities: TRACY_SIDE,
      },
      {
        name: 'Valley Christian Church Food Pantry',
        what: 'A church food pantry for the Tracy area.',
        who: 'San Joaquin County residents in need.',
        when: 'Call for days and times.',
        bring: 'Proof that you live in San Joaquin County.',
        address: '903 S Corral Hollow Rd, Tracy',
        phone: '209-836-9227',
        source: 'https://foodpantryvalley.wixsite.com/tracy/about_us',
        sourceLabel: 'About the pantry',
        cities: TRACY_SIDE,
      },
      {
        name: 'Tracy Family Resource Center',
        what: 'Food given out three or four times a week, plus help signing up for CalFresh and Medi-Cal.',
        who: 'Its page does not list any rules. Call to ask.',
        when: 'Call for this week’s food days.',
        address: '305 West St, Tracy',
        phone: '209-229-4922',
        source: 'https://cpfsj.org/locations/tracy-family-resource-center/',
        sourceLabel: 'Tracy Family Resource Center',
        cities: TRACY_SIDE,
      },
      {
        name: 'Second Harvest Mobile Fresh',
        what: 'A truck that brings fresh food to different places around the county.',
        who: 'Anyone 18 or older. No ID, proof of address or sign-up.',
        when: 'Stops change. Call or check the food bank’s page for the next one near you.',
        bring: 'Bags or a cart.',
        phone: '209-239-2091',
        source: 'https://localfoodbank.org/mobile-fresh/',
        sourceLabel: 'Second Harvest: Mobile Fresh',
        checked: 'December 21, 2026',
        cities: ALL,
      },
      {
        name: 'Lunch at the Manteca Senior Center',
        what: 'The county’s weekday lunch program for older adults.',
        who: 'Adults 60 and over who register at the front desk. Ask about cost.',
        when: 'Monday to Friday, 11:30 AM, except holidays.',
        address: '295 Cherry Ln, Manteca',
        phone: '209-456-8650',
        source: 'https://www.manteca.gov/575/Senior-Resources',
        sourceLabel: 'City of Manteca: senior resources',
        cities: MANTECA_SIDE,
      },
    ],
  },
  {
    key: 'clothes',
    title: 'Clothes',
    intro: 'Sizes and choices depend on what has been donated.',
    places: [
      {
        name: 'Tracy Interfaith Ministries clothes closet',
        what: 'A bag of clothes and household items, up to once a week. Children can also pick a book or toy.',
        who: 'The same households that qualify for its food: low income, inside the Tracy or Lammersville school district boundaries.',
        when: 'Open Monday to Thursday, 10 AM to 2 PM. Clothing hours may change because of construction nearby, so call first.',
        bring: 'The same papers as for food: ID for everyone, proof of income and proof of address.',
        address: '311 W Grant Line Rd, Tracy',
        phone: '209-836-5424',
        source: 'https://tracyinterfaith.org/get-services/',
        sourceLabel: 'Tracy Interfaith: get help',
        cities: TRACY_SIDE,
      },
      {
        name: 'Calvary Closet',
        what: 'Men’s and women’s clothes, at the back of the church next to the Living Well office.',
        who: 'The church’s page does not list any rules. Call to ask.',
        when: 'Wednesdays, 10:30 AM to 12 PM.',
        address: '815 W Lathrop Rd, Manteca',
        phone: '209-239-1345',
        source: 'https://calvarymanteca.org/living-well',
        sourceLabel: 'Calvary: Living Well',
        cities: MANTECA_SIDE,
      },
      {
        name: 'Tracy Community Connections Center',
        what: 'Showers, with clothes, food and hygiene items. Free haircuts on Mondays, 9 AM to 1 PM.',
        who: 'Clothes, food and hygiene items are for anyone in need.',
        when: 'Monday, Wednesday and Friday, 9 AM to 2 PM.',
        address: 'New Heart Church, 1647 Bessie Ave, Tracy',
        phone: '209-407-9649',
        source: 'https://tracyccc.org/get-help/',
        sourceLabel: 'Tracy Community Connections: get help',
        cities: TRACY_SIDE,
      },
    ],
  },
  {
    key: 'school',
    title: 'School meals and supplies',
    intro:
      'We did not find a place that gives out school supplies all year. Backpack giveaways usually come in summer. Until then, ask your child’s school office or the district below.',
    places: [
      {
        name: 'Free school breakfast and lunch',
        what: 'One breakfast and one lunch each school day, at no charge.',
        who: 'Every student at a California public or charter school, whatever the family earns.',
        when: 'School days. Ask your school about breaks.',
        source: 'https://www.cde.ca.gov/ls/nu/univmealsfaq.asp',
        sourceLabel: 'California Department of Education',
        checked: 'November 14, 2026',
        cities: ALL,
      },
      {
        name: 'Tracy Unified, Prevention Services',
        what: 'Help with enrolling, school meals, rides and tutoring. Its guide also points families to local places for clothes and supplies.',
        who: 'Students in foster care or without a steady home.',
        when: 'Call the district and ask for Prevention Services.',
        phone: '209-830-3200',
        source: 'https://resources.finalsite.net/images/v1793134324/tracyk12caus/pr5zlsvu2zm99yhchjyn/TUSDhomelessbrochure_2026.pdf',
        sourceLabel: 'Tracy Unified guide (PDF)',
        cities: ['Tracy'],
      },
      {
        name: 'Manteca Unified, Transitional Student Success',
        what: 'Help enrolling without the usual papers, staying at the same school, getting rides and school meals.',
        who: 'Students without a steady home, including families sharing housing because of money trouble. Covers Manteca and Lathrop schools in the district.',
        when: 'Call the program.',
        phone: '209-858-0782',
        source: 'https://www.mantecausd.net/staff/departments/educational-services/health-services-and-nurses/transitional-student-success-program',
        sourceLabel: 'Manteca Unified: the program',
        cities: MANTECA_SIDE,
      },
      {
        name: 'Lammersville Unified, Mountain House schools',
        what: 'Information for foster youth and families without a steady home.',
        who: 'Families with children in the district.',
        when: 'Call the district and ask for Student Services.',
        phone: '209-836-7400',
        source: 'https://www.lammersvilleschooldistrict.net/apps/pages/index.jsp?uREC_ID=1210612&type=d&pREC_ID=2237960',
        sourceLabel: 'Lammersville Unified: facts and questions',
        cities: ['Mountain House'],
      },
    ],
  },
  {
    key: 'monthly',
    title: 'Help paying for food every month',
    intro: 'These take an application, then help month after month.',
    places: [
      {
        name: 'CalFresh (food stamps)',
        what: 'Money for groceries each month on a card.',
        who: 'Depends on household size, income and some living costs. Some immigrants qualify too.',
        when: 'Apply online any time at BenefitsCal.com, or call Monday to Friday, 8 AM to 5 PM. If you have almost no money, ask about getting it within 3 days.',
        phone: '209-468-1000',
        source: 'https://www.sjchsa.org/Benefits-and-Assistance/Food-and-Nutrition-Assistance/CalFresh',
        sourceLabel: 'San Joaquin County: CalFresh',
        cities: ALL,
      },
      {
        name: 'WIC for pregnancy, babies and young children',
        what: 'Healthy food and support for mothers and children.',
        who: 'Pregnant or new mothers, and children under 5, in families under the income limit or already on Medi-Cal, CalFresh or CalWORKs. Any parent or caregiver can apply.',
        when: 'Call Monday to Friday, 8:15 AM to 4:45 PM. Visits can be in person, by phone or by video.',
        sites: [
          { name: 'Tracy office', address: '73 E 10th St, Tracy', when: 'Monday to Friday, 8:15 AM to 4:45 PM' },
          { name: 'Manteca office', address: '200 Cottage Ave #202, Manteca', when: 'Wednesday to Friday, 8:15 AM to 4:45 PM. Call ahead' },
        ],
        phone: '209-870-5000',
        source: 'https://cmcwic.mayaco.com/en-us',
        sourceLabel: 'Community Medical Centers WIC',
        cities: ALL,
      },
    ],
  },
]

// Shown only through the Pacific date in `through`, so a holiday notice never goes stale.
export const FREE_HELP_NOTICES = [
  {
    through: '2027-01-03',
    text: 'The Second Harvest food bank is closed December 24 to January 3 and reopens Monday, January 4. Other places may also change their hours for the holidays, so call before you go.',
    source: 'https://localfoodbank.org/',
  },
]

export function activeFreeHelpNotices(now = new Date()) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
  return FREE_HELP_NOTICES.filter(notice => today <= notice.through)
}

export function freeHelpCity(value?: string | string[]): FreeHelpCity | null {
  return RELAUNCH_CITY_NAMES.find(name => name === value) ?? null
}

export function freeHelpFor(city: FreeHelpCity | null): FreeHelpGroup[] {
  if (!city) return FREE_HELP
  return FREE_HELP.map(group => ({ ...group, places: group.places.filter(place => place.cities.includes(city)) }))
    .filter(group => group.places.length > 0)
}

export const freeHelpPath = (city?: string) => city ? `/free-help?${new URLSearchParams({ city })}` : '/free-help'
