import type { ResidentResource } from "./new-resident";

export type CityPhone = { label: string; number: string; note?: string };
export type CityHelp = {
  // Pacific date on which every link and number below was read on its source page.
  checked: string;
  source: string;
  groups: { title: string; items: ResidentResource[] }[];
  phones: { source: string; note: string; items: CityPhone[] };
};

// Our own wording only: the city reserves rights to its text and photos.
// Leave out fees and dated notices, which change without warning.
export const CITY_HELP: Partial<Record<string, CityHelp>> = {
  "mountain-house": {
    checked: "December 25, 2026",
    source: "https://www.mountainhouseca.gov/",
    groups: [
      {
        title: "Bills, repairs and roads",
        items: [
          {
            title: "Pay your water bill",
            detail:
              "One city bill covers water, sewer, storm drain and garbage. Pay online, by phone, by mail or at Town Hall.",
            href: "https://www.mountainhouseca.gov/275/Pay-My-Bill-Manage-My-Account",
          },
          {
            title: "Report a problem to the city",
            detail:
              "Tell the city about a road hazard, a broken water pipe, flooding or a code concern.",
            href: "https://www.mountainhouseca.gov/269/Report",
          },
          {
            title: "Road closures and city news",
            detail:
              "The city posts closures, detours and construction updates with its news.",
            href: "https://www.mountainhouseca.gov/CivicAlerts.aspx",
          },
          {
            title: "Garbage, recycling and bulky items",
            detail:
              "Missed pickup, a broken cart or a couch to get rid of? West Valley Disposal handles it.",
            href: "https://www.mountainhouseca.gov/264/Garbage-Recycling",
          },
        ],
      },
      {
        title: "Safety, pets and permits",
        items: [
          {
            title: "Sign up for emergency alerts",
            detail:
              "Get severe weather, evacuation and sudden road closure alerts by text, call or email.",
            href: "https://member.everbridge.net/311578402488612/login",
          },
          {
            title: "Animal control",
            detail:
              "San Joaquin County Animal Services handles bites and barking dogs. The Stockton shelter helps with found strays and adoption.",
            href: "https://www.mountainhouseca.gov/250/Animal-Control",
          },
          {
            title: "Building permits",
            detail:
              "Check what needs a permit before a remodel or addition, then apply and book inspections.",
            href: "https://www.mountainhouseca.gov/193/Building",
          },
          {
            title: "Business license",
            detail:
              "Every business operating in Mountain House needs a city license.",
            href: "https://www.mountainhouseca.gov/197/Business-License",
          },
          {
            title: "RV, boat and trailer parking",
            detail:
              "Parking one on the street overnight takes a city permit. Without it you can be fined and towed.",
            href: "https://www.mountainhouseca.gov/242/Roads-Transportation",
          },
        ],
      },
      {
        title: "Parks, parties and things to do",
        items: [
          {
            title: "Book a park, picnic area or room",
            detail:
              "Planning a birthday or a family get-together? See what is open and reserve it on the city's booking site.",
            href: "https://secure.rec1.com/CA/city-of-mountain-house/catalog",
          },
          {
            title: "Parks and tennis courts",
            detail:
              "What each kind of park offers, how to book a tennis court, and what a large public event needs.",
            href: "https://www.mountainhouseca.gov/205/Parks-Open-Spaces",
          },
          {
            title: "Classes for adults 55 and over",
            detail:
              "The Prime Time Seniors program runs classes and socials such as Zumba Gold and chair yoga.",
            href: "https://www.mountainhouseca.gov/213/Prime-Time-Seniors",
          },
          {
            title: "City calendar",
            detail:
              "City events, council meetings and the days Town Hall is closed.",
            href: "https://www.mountainhouseca.gov/Calendar.aspx",
          },
          {
            title: "Mountain House Library",
            detail: "Hours, the catalog and holds for the branch on Main Street.",
            href: "https://www.mountainhouseca.gov/260/Mountain-House-Library",
          },
        ],
      },
    ],
    phones: {
      source: "https://www.mountainhouseca.gov/261/Emergency-Contact-List",
      note: "The city lists these for urgent problems on evenings and weekends. During office hours, call Town Hall first at 209-831-2300.",
      items: [
        {
          label: "Water or sewer emergency",
          number: "209-820-6702",
          note: "Inframark. Also major flooding and hydrants.",
        },
        {
          label: "Power outage or downed line",
          number: "209-526-8222",
          note: "Modesto Irrigation District",
        },
        { label: "Gas emergency", number: "800-743-5000", note: "PG&E" },
        {
          label: "Street or traffic light out",
          number: "844-544-4888",
          note: "Saint Francis Electric",
        },
        {
          label: "Sheriff, not an emergency",
          number: "209-468-4400",
        },
        {
          label: "Fire, not an emergency",
          number: "209-407-2990",
        },
      ],
    },
  },
};
