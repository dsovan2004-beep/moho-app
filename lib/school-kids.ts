import { RELAUNCH_CITY_NAMES } from './cities'
import { SERVICE_PAGES, serviceDirectoryHref, servicePagePath } from './service-pages'

export type SchoolKidsCity = (typeof RELAUNCH_CITY_NAMES)[number]
export type SchoolKidsPlace = {
  name: string
  what: string
  // Short labeled answers, in the order a parent asks them.
  facts: { label: string; text: string }[]
  address?: string
  phone?: string
  // The district's, agency's, program's or league's own page. Never a third-party list or news story.
  source: string
  sourceLabel: string
  more?: { label: string; href: string }[]
  // Set only when the copy of the page we read was older than SCHOOL_KIDS_CHECKED.
  checked?: string
  cities: readonly SchoolKidsCity[]
}
export type SchoolKidsGroup = { key: string; title: string; intro: string; places: SchoolKidsPlace[]; gaps?: Partial<Record<SchoolKidsCity, string>> }

// Pacific date on which every page below was read, unless a place has its own date.
export const SCHOOL_KIDS_CHECKED = 'December 25, 2026'

const ALL = RELAUNCH_CITY_NAMES
const MANTECA_SIDE: readonly SchoolKidsCity[] = ['Manteca', 'Lathrop']

// Parents act on these dates and rules. When a page does not give a date, price or rule, say so or say
// to call; never fill the gap from a list or an old season. Notes: docs/research/school-kids-2026-12-25.md.
export const SCHOOL_KIDS: SchoolKidsGroup[] = [
  {
    key: 'sign-up',
    title: 'Sign up for school',
    intro: 'Your home address decides your district, and a city can have more than one. Check the address first, then start with that district.',
    places: [
      {
        name: 'Lammersville Unified',
        what: 'The school district for Mountain House.',
        facts: [
          { label: 'When', text: '2026–27 sign-up is open now. 2027–28 opens Monday, February 1, 2027, at 7 AM.' },
          { label: 'How', text: 'Fill in the online form, then send the papers it asks for. Your child is not enrolled until the papers are checked.' },
          { label: 'Good to know', text: 'If your neighborhood school is full, your child can be placed at another school and put on a waiting list. Proof of address rules changed in February 2026.' },
          { label: 'Youngest age', text: 'For transitional kindergarten in 2027–28, your child must turn 4 by September 1, 2027.' },
        ],
        phone: '209-836-7400',
        source: 'https://www.lammersvilleschooldistrict.net/Enrollment/',
        sourceLabel: 'Lammersville Unified: enrollment',
        cities: ['Mountain House'],
      },
      {
        name: 'Tracy Unified',
        what: 'Schools in much of Tracy, including Tracy, West and Kimball high schools.',
        facts: [
          { label: 'When', text: 'Sign-up for 2026–27 is open. We did not find an opening date for 2027–28, so call to ask.' },
          { label: 'How', text: 'New students start online. For transitional kindergarten, print and sign the form, then take it with your papers to your neighborhood school.' },
          { label: 'Bring', text: 'Proof of address, birth certificate or passport, shot record and a parent’s photo ID. The page lists the exact papers.' },
          { label: 'Youngest age', text: 'For transitional kindergarten in 2027–28, your child must turn 4 by September 1, 2027.' },
        ],
        phone: '209-830-3200',
        source: 'https://www.tracy.k12.ca.us/programs/transitional-kindergarten',
        sourceLabel: 'Tracy Unified: youngest students',
        more: [
          { label: 'Online sign-up', href: 'https://www.tracy.k12.ca.us/parents/aeries-online-enrollment' },
          { label: 'Find your school by address', href: 'https://www.tracy.k12.ca.us/parentstudent-information/zoned-schoolboundaries' },
        ],
        cities: ['Tracy'],
      },
      {
        name: 'Jefferson School District',
        what: 'Five Tracy schools through 8th grade: Jefferson, Traina, Monticello, Hawkins and Corral Hollow.',
        facts: [
          { label: 'When', text: 'Its page gives no dates. Call the school or district.' },
          { label: 'How', text: 'Fill in the online form, then take your papers to the school office.' },
          { label: 'Bring', text: 'A PG&E or city utility bill plus a lease, deed or mortgage statement, a shot record from your doctor, proof of birth and a parent’s California ID.' },
          { label: 'Good to know', text: 'If your neighborhood school is overcrowded, your child may go to another school in the district.' },
        ],
        phone: '209-836-3388',
        source: 'https://jms.jeffersonschooldistrict.com/families/registration',
        sourceLabel: 'Jefferson School: registration',
        cities: ['Tracy'],
      },
      {
        name: 'Manteca Unified',
        what: 'Schools in Manteca and much of Lathrop.',
        facts: [
          { label: 'When', text: '2026–27 sign-up is open now. 2027–28 opens January 11, 2027. Forms sent before then are not accepted.' },
          { label: 'How', text: 'Look up your school by address, fill in the online form, and wait for the school to call you in.' },
          { label: 'Bring', text: 'Proof of address from the last 30 days, proof of birth and shot records. Kindergarten and 1st grade also need a dental form.' },
          { label: 'Youngest age', text: 'For 2027–28, your child must turn 4 by September 1, 2027 for transitional kindergarten, or 5 for kindergarten.' },
        ],
        phone: '209-825-3200',
        source: 'https://www.mantecausd.net/our-district/registration/2027-28-new-student-registration',
        sourceLabel: 'Manteca Unified: 2027–28 sign-up',
        more: [
          { label: '2026–27 sign-up', href: 'https://www.mantecausd.net/our-district/registration/2026-27-new-student-registration' },
          { label: 'Find your school by address', href: 'https://www.schoolsitelocator.com/apps/manteca/' },
        ],
        cities: MANTECA_SIDE,
      },
      {
        name: 'River Islands Academies',
        what: 'Four charter schools in Lathrop that start with transitional kindergarten. New students get in by a drawing.',
        facts: [
          { label: 'When', text: 'Apply for 2027–28 from January 5 to January 30, 2027. Any day in that window counts the same. Names are drawn February 17.' },
          { label: 'How', text: 'Send one form per child, on the school’s website. Children already enrolled do not apply.' },
          { label: 'Good to know', text: 'The schools do not expect room for new students from outside the Banta Unified district. River Islands is inside it.' },
          { label: 'Youngest age', text: 'Your child must turn 4 by September 1, 2027 for transitional kindergarten, or 5 for kindergarten.' },
        ],
        phone: '209-229-4700',
        source: 'https://www.riacademies.net/ritecha_enrollment.aspx',
        sourceLabel: 'River Islands Academies: enrollment',
        cities: ['Lathrop'],
      },
      {
        name: 'Banta Unified',
        what: 'The district that covers River Islands in Lathrop. It runs River Islands High School and Banta Elementary near Tracy.',
        facts: [
          { label: 'When', text: 'Forms for 2026–27 are on its website. No date is given for 2027–28 yet.' },
          { label: 'How', text: 'Download the packet for your child’s grade. Call to ask where to return it and what to bring.' },
        ],
        phone: '209-229-4651',
        source: 'https://www.bantasd.org/rihsregistration',
        sourceLabel: 'River Islands High: registration',
        more: [{ label: 'Banta Elementary packets', href: 'https://www.bantasd.org/bantaregistration' }],
        cities: ['Lathrop', 'Tracy'],
      },
    ],
  },
  {
    key: 'rides',
    title: 'Get to school',
    intro: 'School buses usually serve only your neighborhood school, and you need to sign up first.',
    gaps: { 'Mountain House': 'We could not find bus rules on the Mountain House school district’s website. Call Lammersville Unified at 209-836-7400 to ask if there is a bus for your address.' },
    places: [
      {
        name: 'Tracy Unified school bus',
        what: 'Rides between your bus stop and your neighborhood school.',
        facts: [
          { label: 'Who can ride', text: 'Students at their neighborhood school who live inside the bus area. Transfer students usually can’t. Not every school has a bus.' },
          { label: 'Cost', text: '2026–27 pass: $360 a year round trip or $180 one way for one student. Half that for one semester. Ask about free or lower-cost passes.' },
          { label: 'How', text: 'Finish school sign-up first, then apply for the pass online, by mail or in person.' },
        ],
        phone: '209-830-3216',
        source: 'https://www.tracy.k12.ca.us/departments/transportation',
        sourceLabel: 'Tracy Unified: school bus',
        cities: ['Tracy'],
      },
      {
        name: 'Jefferson School District bus',
        what: 'Rides for families inside the district’s bus areas.',
        facts: [
          { label: 'Who can ride', text: 'Students who live in an approved bus area. They use the stop closest to home.' },
          { label: 'Cost', text: 'There is a fee. Call for this year’s price.' },
          { label: 'How', text: 'Get a bus pass form from any school office and buy the pass before the first ride.' },
        ],
        phone: '209-836-3388',
        source: 'https://resources.finalsite.net/images/v1784319817/jeffersonschooldistrictcom/dscykgucouz9nqwhi0ij/2026-2027HandbookENGLISH.pdf',
        sourceLabel: 'Jefferson 2026–27 handbook (PDF)',
        checked: 'November 9, 2026',
        cities: ['Tracy'],
      },
      {
        name: 'Manteca Unified school bus',
        what: 'Rides to your neighborhood school if you live too far to walk.',
        facts: [
          { label: 'Who can ride', text: 'Students more than 1.25 miles from elementary school, or 2.5 miles from high school. No bus for transitional kindergarten.' },
          { label: 'Cost', text: 'Its page does not mention a fee. Call to ask.' },
          { label: 'How', text: 'Check the school’s No Bus Zone map, then turn in the bus form at your child’s school.' },
        ],
        phone: '209-825-3200',
        source: 'https://www.mantecausd.net/families/welcome-to-musd',
        sourceLabel: 'Manteca Unified: bus rules',
        cities: MANTECA_SIDE,
      },
      {
        name: 'TRACER city bus',
        what: 'Tracy’s city bus. Some weekday routes run at school times to Tracy, West and Kimball high schools.',
        facts: [
          { label: 'Cost', text: 'The city says students ride free all year on regular routes. Carry a student ID or class schedule.' },
          { label: 'When', text: 'Regular routes run Monday to Saturday. School-time routes run on weekdays only, and some trips are Monday only.' },
        ],
        phone: '209-831-4287',
        source: 'https://www.cityoftracy.org/I-Want-To/View/Tracer-Bus-Service',
        sourceLabel: 'City of Tracy: TRACER',
        more: [{ label: 'Routes and times (PDF)', href: 'https://www.cityoftracy.org/files/assets/city/v/1/public-works/documents/tracer/fixed-route-english-web.pdf' }],
        cities: ['Tracy'],
      },
      {
        name: 'Manteca Transit',
        what: 'Manteca’s city bus.',
        facts: [
          { label: 'Cost', text: 'Free for anyone 18 and under in the city’s 2026–27 offer. Call to check it is still on.' },
          { label: 'When', text: 'All five routes run Monday to Friday from 5:30 AM. Routes 2, 4 and 5 also run on Saturday.' },
        ],
        phone: '209-456-8888',
        source: 'https://www.manteca.gov/387/News-Promotions',
        sourceLabel: 'Manteca Transit: youth ride free',
        more: [{ label: 'Routes and hours', href: 'https://www.manteca.gov/382/Fixed-Route-Service-Fares' }],
        cities: ['Manteca'],
      },
    ],
  },
  {
    key: 'child-care',
    title: 'Child care and after school',
    intro: 'After-school programs run by districts can fill up. Ask early, and ask about the waiting list.',
    places: [
      {
        name: 'Help finding child care',
        what: 'The Family Resource Center gives parents a list of licensed child care near them.',
        facts: [
          { label: 'Who', text: 'Any family in San Joaquin County. English and Spanish.' },
          { label: 'When', text: 'Monday to Friday, 8 AM to 5:30 PM. You can also ask online.' },
          { label: 'Good to know', text: 'The list is not a recommendation. Visit and check references yourself.' },
        ],
        phone: '209-461-2908',
        source: 'https://frcsj.org/choosing-care/',
        sourceLabel: 'Family Resource Center: choosing care',
        more: [{ label: 'Check a child care license', href: 'https://www.cdss.ca.gov/inforesources/child-care-licensing/resources-for-parents' }],
        cities: ALL,
      },
      {
        name: 'Help paying for child care',
        what: 'The Family Resource Center can pay part or all of the cost for families who qualify.',
        facts: [
          { label: 'Who', text: 'Depends on income, family size and why you need care, such as work or school. Immigration status is not part of the form.' },
          { label: 'How', text: 'Join the waiting list online or on paper. Money is limited, so joining does not promise a place.' },
        ],
        phone: '209-461-2910',
        source: 'https://frcsj.org/paying-for-care/',
        sourceLabel: 'Family Resource Center: paying for care',
        cities: ALL,
      },
      {
        name: 'Head Start San Joaquin',
        what: 'Early learning for children from birth to age 5, and support during pregnancy.',
        facts: [
          { label: 'Who', text: 'Based on family income, but all families are encouraged to apply.' },
          { label: 'Where', text: 'Tracy, Manteca and Lathrop are on its list of places served. Mountain House is not listed, so ask for the closest site.' },
          { label: 'How', text: 'Apply online, by phone or in person. Monday to Friday, 8 AM to 5 PM.' },
        ],
        phone: '209-468-4933',
        source: 'https://www.sjcoe.org/schools/head-start',
        sourceLabel: 'County Office of Education: Head Start',
        cities: ALL,
      },
      {
        name: 'Tracy Unified preschool',
        what: 'Half-day preschool, Monday to Friday, at four Tracy schools.',
        facts: [
          { label: 'Who', text: 'Ages 3 and 4, in families that meet the income or other rules, such as getting Medi-Cal or CalFresh.' },
          { label: 'How', text: 'Go to 1618 Chester Drive, behind McKinley School, to join the waiting list.' },
        ],
        phone: '209-830-3355',
        source: 'https://www.tracy.k12.ca.us/programs/preschool',
        sourceLabel: 'Tracy Unified: preschool',
        cities: ['Tracy'],
      },
      {
        name: 'Preschool through Manteca Unified',
        what: 'Camp Preschool, a free part-day program at several school sites, and other choices.',
        facts: [
          { label: 'Who', text: 'Children who turn 3 by December 1 and live in Manteca, Lathrop, French Camp or Weston Ranch. Income rules may apply.' },
          { label: 'How', text: 'Call Camp Preschool directly. The district does not take the sign-ups.' },
        ],
        phone: '209-789-6445',
        source: 'https://www.mantecausd.net/our-district/registration/preschool-information',
        sourceLabel: 'Manteca Unified: preschool',
        cities: MANTECA_SIDE,
      },
      {
        name: 'Mountain House after-school program',
        what: 'The school district’s own program after class, called ELOP.',
        facts: [
          { label: 'Who', text: 'Transitional kindergarten to 6th grade. Children with the greatest need get places first, then a drawing.' },
          { label: 'When', text: 'From the end of class until about 5 PM.' },
          { label: 'How', text: 'Send the interest form through ParentSquare, the school’s messaging app. You apply again every year. Ask if any places are open now.' },
        ],
        phone: '209-836-7210',
        source: 'https://www.lammersvilleschooldistrict.net/apps/pages/index.jsp?uREC_ID=3969475&type=d&pREC_ID=2511533',
        sourceLabel: 'Lammersville Unified: ELOP sign-up',
        more: [{ label: 'Hours and pick-up rules', href: 'https://www.lammersvilleschooldistrict.net/apps/pages/index.jsp?uREC_ID=3969475&type=d&pREC_ID=2587909' }],
        cities: ['Mountain House'],
      },
      {
        name: 'Tracy Unified after-school program',
        what: 'The school district’s own program outside class time, called ELOP.',
        facts: [
          { label: 'Who', text: 'All grades at most Tracy Unified schools. English learners, foster youth, and children who get low-cost meals or have no steady home go first.' },
          { label: 'How', text: 'Confirm your child’s school records online, then register. You start on the waiting list until staff review the form.' },
        ],
        phone: '209-830-3294',
        source: 'https://www.tracy.k12.ca.us/programs/elop',
        sourceLabel: 'Tracy Unified: ELOP',
        cities: ['Tracy'],
      },
      {
        name: 'Boys & Girls Clubs of Tracy',
        what: 'After-school clubs at a clubhouse and about 20 Tracy schools, including Jefferson district schools.',
        facts: [
          { label: 'When', text: 'From the last bell until 6 PM. On school breaks, 8 AM to 6 PM.' },
          { label: 'Cost', text: 'Free for now. Trips and some activities may cost extra.' },
          { label: 'How', text: 'Fill in the form for your school and give it to club staff there.' },
        ],
        address: '753 W Lowell Ave, Tracy',
        phone: '209-832-2582',
        source: 'https://bgctracy.org/faqs/',
        sourceLabel: 'Boys & Girls Clubs of Tracy: questions',
        more: [{ label: 'All school sites', href: 'https://bgctracy.org/site-locations/' }],
        cities: ['Tracy'],
      },
      {
        name: 'Manteca Unified 9-Hour Day',
        what: 'Care after school at every school in the district, and before school at some.',
        facts: [
          { label: 'Who', text: 'Transitional kindergarten to 8th grade, at the child’s own school.' },
          { label: 'When', text: 'From 6 AM until class starts, where offered, and from the last bell until 6 PM.' },
          { label: 'How', text: 'Send the interest form on its page. You get an email with the answer. Ask about cost.' },
        ],
        phone: '209-858-0941',
        source: 'https://www.mantecausd.net/programs-services/expanded-learning-oppportunities-program/expanded-learning-opportunities-9hr-day-program',
        sourceLabel: 'Manteca Unified: 9-Hour Day',
        cities: MANTECA_SIDE,
      },
      {
        name: 'Boys & Girls Clubs of Manteca & Lathrop',
        what: 'A club with sports, art, homework and life skills.',
        facts: [
          { label: 'Who', text: 'Ages 5 to 18.' },
          { label: 'When', text: 'School days, Monday to Friday, 3 to 7 PM. Summer and breaks, 10 AM to 4 PM.' },
          { label: 'Cost', text: '$60 per child a year. Call to confirm.' },
        ],
        address: '525 W Alameda St, Manteca',
        phone: '209-239-5437',
        source: 'https://www.bgcml.org/',
        sourceLabel: 'Boys & Girls Clubs of Manteca & Lathrop',
        cities: MANTECA_SIDE,
      },
      {
        name: 'River Islands Academies before and after school',
        what: 'Care at the four charter schools, run by Give Every Child A Chance.',
        facts: [
          { label: 'Who', text: 'Children at their own River Islands Academies school.' },
          { label: 'How', text: 'Register online, then wait for a call saying you have a place. Ask about cost and hours.' },
        ],
        phone: '209-825-7003',
        source: 'https://gecac.ce.eleyo.com/child-care/1/river-island-academies',
        sourceLabel: 'Give Every Child A Chance: River Islands',
        cities: ['Lathrop'],
      },
      {
        name: 'Free tutoring, Give Every Child A Chance',
        what: 'Help with a child’s hardest subject, two or three times a week for about an hour.',
        facts: [
          { label: 'Who', text: 'Kindergarten to 12th grade, for students who are falling behind.' },
          { label: 'Where', text: 'Several places, including the Tracy and Manteca libraries, the Manteca Boys & Girls Club and Mossdale Elementary in Lathrop.' },
          { label: 'How', text: 'Apply online and send a report card. Without it, your child is not put on the waiting list.' },
        ],
        phone: '209-825-7003',
        source: 'https://gecac.ce.eleyo.com/child-care/2/gecac-tutoring-encourages-achievement-coaching-hardwork',
        sourceLabel: 'Give Every Child A Chance: tutoring',
        cities: ['Tracy', 'Manteca', 'Lathrop'],
      },
    ],
  },
  {
    key: 'sports',
    title: 'Kids’ sports',
    intro: 'Most leagues sign up months before the season. If a date is missing below, the league has not posted it on the page we read.',
    places: [
      {
        name: 'Mountain House Flag Football and Cheer',
        what: 'Flag football and cheer.',
        facts: [
          { label: 'Who', text: 'Ages 5 to 14.' },
          { label: 'When', text: '2026 sign-up ran March 1 to May 31, with games from August to October. 2027 dates are not posted yet.' },
          { label: 'Cost', text: '$200 in 2026, or $250 for late football sign-up.' },
        ],
        source: 'https://mhflagfootball.com/youth-flag-football',
        sourceLabel: 'Mountain House Flag Football',
        more: [{ label: 'Cheer', href: 'https://mhflagfootball.com/youth-cheer' }],
        cities: ['Mountain House'],
      },
      {
        name: 'Mountain House Sailfish swim club',
        what: 'Swim lessons and a swim team in the heated outdoor pool at Mountain House High School.',
        facts: [
          { label: 'Who', text: 'Lessons from age 3, for adults too.' },
          { label: 'When', text: 'The waiting list for winter 2027 lessons is open. The team’s spring season is March to May.' },
          { label: 'Cost', text: 'Lessons are $17 each, paid when you register.' },
        ],
        source: 'https://mhflagfootball.com/mh-swim-club',
        sourceLabel: 'Mountain House Sailfish',
        cities: ['Mountain House'],
      },
      {
        name: 'Mountain House Youth Soccer League',
        what: 'Soccer practice on Wednesdays and matches on Saturdays, all year.',
        facts: [
          { label: 'Who', text: 'Ages 5 to 14 for practice, from age 4 for matches.' },
          { label: 'Cost', text: '$100 for practice only, or $179 a month for one child. Its page also offers a free trial.' },
          { label: 'Where', text: 'Sebastian Questa Elementary School.' },
        ],
        address: '685 N Montebello St, Mountain House',
        source: 'https://www.mountainhouseysl.com/registration',
        sourceLabel: 'Mountain House Youth Soccer League',
        cities: ['Mountain House'],
      },
      {
        name: 'City of Mountain House activities',
        what: 'City classes and summer camps.',
        facts: [
          { label: 'When', text: 'See the city’s online catalog for what is open now. Summer 2027 camps will be posted in April.' },
        ],
        phone: '209-831-5623',
        source: 'https://www.mountainhouseca.gov/204/Recreation-Programs',
        sourceLabel: 'City of Mountain House: recreation',
        cities: ['Mountain House'],
      },
      {
        name: 'Tracy Youth Soccer League',
        what: 'Spring soccer for fun, with Saturday games at Legacy Fields.',
        facts: [
          { label: 'Who', text: 'The league takes ages 4 to 18.' },
          { label: 'When', text: 'Spring 2027 sign-up is open. Practice starts around March, with games through May.' },
          { label: 'Cost', text: '$175 per player, with no refunds. $50 off with code SPRING27 through December 31, 2026.' },
        ],
        source: 'https://tracyyouthsoccer.com/registration',
        sourceLabel: 'Tracy Youth Soccer League: registration',
        cities: ['Tracy'],
      },
      {
        name: 'Junior Giants baseball and softball',
        what: 'A free eight-week summer league run by the City of Tracy.',
        facts: [
          { label: 'Who', text: 'Boys and girls going into kindergarten through 8th grade.' },
          { label: 'When', text: '2027 sign-up opens in early April.' },
          { label: 'Cost', text: 'Free.' },
        ],
        phone: '209-831-6202',
        source: 'https://www.cityoftracy.org/Departments/Parks-Recreation-Community-Services/Recreation-Programs/Athletics',
        sourceLabel: 'City of Tracy: athletics',
        cities: ['Tracy'],
      },
      {
        name: 'Tracy Junior Golden State basketball',
        what: 'The city’s basketball league, with Saturday games from January to early March.',
        facts: [
          { label: 'Who', text: '3rd to 6th grade, boys’ and girls’ teams.' },
          { label: 'When', text: 'Sign-up for the 2027 season has closed. It ran August 10 to November 30, 2026.' },
        ],
        phone: '209-831-6202',
        source: 'https://www.cityoftracy.org/Departments/Parks-Recreation-Community-Services/Recreation-Programs/Athletics',
        sourceLabel: 'City of Tracy: athletics',
        cities: ['Tracy'],
      },
      {
        name: 'Manteca Area Soccer League',
        what: 'Soccer for fun and for beginners in Manteca.',
        facts: [
          { label: 'When', text: 'The league posted its spring sign-up link in November 2026.' },
          { label: 'Good to know', text: 'We did not find ages, dates or cost on its page. Call to ask.' },
        ],
        phone: '209-831-3843',
        source: 'https://www.mantecasoccer.org/',
        sourceLabel: 'Manteca Area Soccer League',
        cities: ['Manteca'],
      },
      {
        name: 'City of Manteca youth basketball',
        what: 'A league for boys and girls, with Saturday games in January and February.',
        facts: [
          { label: 'When', text: 'Players must go to a skills day in the fall, so look for sign-up before then. Call for dates and ages.' },
        ],
        phone: '209-456-8600',
        source: 'https://www.manteca.gov/607/Youth-Leagues',
        sourceLabel: 'City of Manteca: youth leagues',
        checked: 'December 22, 2026',
        cities: ['Manteca'],
      },
      {
        name: 'Lathrop Little League',
        what: 'Baseball in Lathrop.',
        facts: [
          { label: 'Who', text: 'Ages 4 to 16.' },
          { label: 'When', text: 'Its page still shows spring 2026 sign-up. Call to ask about 2027.' },
        ],
        phone: '209-346-8692',
        source: 'https://www.lathroplittleleague.org/',
        sourceLabel: 'Lathrop Little League',
        cities: ['Lathrop'],
      },
    ],
  },
]

// Each date disappears by itself after `through` (Pacific), so the list never shows a missed deadline.
export const SCHOOL_KIDS_DATES: { through: string; when: string; text: string; source: string; cities: readonly SchoolKidsCity[] }[] = [
  { through: '2027-01-30', when: 'January 5 to 30', text: 'Apply for the River Islands Academies drawing for 2027–28.', source: 'https://www.riacademies.net/ritecha_enrollment.aspx', cities: ['Lathrop'] },
  { through: '2027-01-11', when: 'January 11', text: 'Manteca Unified opens sign-up for 2027–28.', source: 'https://www.mantecausd.net/our-district/registration/2027-28-new-student-registration', cities: MANTECA_SIDE },
  { through: '2027-02-01', when: 'February 1, 7 AM', text: 'Lammersville Unified opens sign-up for 2027–28.', source: 'https://www.lammersvilleschooldistrict.net/Enrollment/', cities: ['Mountain House'] },
  { through: '2027-04-10', when: 'Early April', text: 'Sign-up opens for free Junior Giants baseball and softball in Tracy.', source: 'https://www.cityoftracy.org/Departments/Parks-Recreation-Community-Services/Recreation-Programs/Athletics', cities: ['Tracy'] },
]

export function schoolKidsDates(city: SchoolKidsCity | null, now = new Date()) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
  return SCHOOL_KIDS_DATES.filter(date => today <= date.through && (!city || date.cities.includes(city)))
}

export function schoolKidsCity(value?: string | string[]): SchoolKidsCity | null {
  return RELAUNCH_CITY_NAMES.find(name => name === value) ?? null
}

export function schoolKidsFor(city: SchoolKidsCity | null): SchoolKidsGroup[] {
  if (!city) return SCHOOL_KIDS
  return SCHOOL_KIDS.map(group => ({ ...group, places: group.places.filter(place => place.cities.includes(city)) }))
}

export const schoolKidsPath = (city?: string) => city ? `/school-kids?${new URLSearchParams({ city })}` : '/school-kids'

const DIRECTORY_SERVICES: Record<string, string[]> = {
  'child-care': ['daycare', 'preschools', 'babysitting', 'nanny-care', 'tutors'],
  sports: ['dance-classes'],
}
const DIRECTORY_SEARCHES: Record<string, { label: string; q: string }[]> = {
  sports: [{ label: 'Swim lessons', q: 'swim lessons' }, { label: 'Martial arts', q: 'martial arts' }, { label: 'Gymnastics', q: 'gymnastics' }],
}

// Businesses we already list stay in the directory; this page links to them instead of repeating them.
// `counts` is null when listings could not be read; then every link shows, without a number.
export function schoolKidsDirectoryLinks(groupKey: string, city: SchoolKidsCity | null, counts: Map<string, number> | null) {
  const where = city ?? 'All Cities'
  const services = (DIRECTORY_SERVICES[groupKey] ?? []).flatMap(key => {
    const service = SERVICE_PAGES.find(item => item.key === key)!
    const path = city && servicePagePath(city, key)
    const count = path && counts ? counts.get(path) ?? 0 : null
    return count === 0 ? [] : [{ label: service.label, href: path || serviceDirectoryHref(service, where), count }]
  })
  const searches = (DIRECTORY_SEARCHES[groupKey] ?? []).map(item => ({ label: item.label, href: `/directory?${new URLSearchParams({ city: where, q: item.q })}`, count: null }))
  return [...services, ...searches]
}
