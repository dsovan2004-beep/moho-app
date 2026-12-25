import type { ResidentResource } from "./new-resident";

export type CityPhone = { label: string; number: string; note?: string };
export type CityHelp = {
  // Pacific date on which every link and number below was read on its source page.
  checked: string;
  source: string;
  groups: { title: string; items: ResidentResource[] }[];
  phones: {
    title: string;
    source: string;
    sourceLabel: string;
    note: string;
    items: CityPhone[];
  };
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
            detail:
              "Hours, the catalog and holds for the branch on Main Street.",
            href: "https://www.mountainhouseca.gov/260/Mountain-House-Library",
          },
        ],
      },
    ],
    phones: {
      title: "Something urgent after hours?",
      sourceLabel: "City’s emergency contact list",
      source: "https://www.mountainhouseca.gov/261/Emergency-Contact-List",
      note: "The city lists these for urgent problems on evenings and weekends. During office hours, call Town Hall first at 209-831-2300.",
      items: [
        {
          label: "Water or sewer emergency",
          number: "209-820-6702",
          note: "Inframark. Also major flooding and hydrants.",
        },
        {
          label: "Power outage",
          number: "209-526-8222",
          note: "Modesto Irrigation District",
        },
        {
          label: "Gas leak, after 911",
          number: "800-743-5000",
          note: "PG&E",
        },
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
  tracy: {
    checked: "December 25, 2026",
    source: "https://www.cityoftracy.org/",
    groups: [
      {
        title: "Bills, repairs and roads",
        items: [
          {
            title: "Pay your water bill",
            detail:
              "One city bill covers water, sewer and garbage. Pay online, by phone, by mail or at City Hall. Low-income households can apply for a lower rate.",
            href: "https://www.cityoftracy.org/Departments/Finance/Utilities/Payment-Options",
          },
          {
            title: "Report a problem to the city",
            detail:
              "Tell the city about a street light, traffic signal, animal or building problem, and follow your request online.",
            href: "https://app.govoutreach.com/tracy/public/crm/topics",
          },
          {
            title: "Road work and big projects",
            detail:
              "See the city's active construction projects and what they mean for traffic.",
            href: "https://www.cityoftracy.org/Departments/Public-Works/Projects-Construction/Major-Projects-Construction-Updates",
          },
          {
            title: "Garbage and recycling days",
            detail:
              "Garbage and organics go out weekly, recycling every other week. Check which week is yours.",
            href: "https://www.cityoftracy.org/Departments/Public-Works/Recycling-Solid-Waste/Garbage-Recycling-Schedule",
          },
          {
            title: "Free bulky item pickup",
            detail:
              "Homes with city garbage service can book one free pickup each calendar year for things like a couch or mattress.",
            href: "https://www.cityoftracy.org/Departments/Public-Works/Recycling-Solid-Waste/Annual-Residential-Bulky-Items-Pick-Up-Program",
          },
        ],
      },
      {
        title: "Safety, pets and permits",
        items: [
          {
            title: "Animal shelter and services",
            detail:
              "Lost a pet, found a stray or want to adopt? Tracy runs its own shelter on Paradise Road.",
            href: "https://www.tracypd.com/Operations/Bureau-of-Support-Services/Animal-Services",
          },
          {
            title: "Code enforcement",
            detail:
              "Where to turn about illegal dumping, junk vehicles on private property or an unsafe building.",
            href: "https://www.tracypd.com/Operations/Bureau-of-Special-Operations/Code-Enforcement",
          },
          {
            title: "Building permits",
            detail:
              "Apply online for building, grading and solar permits, with forms and answers to common questions.",
            href: "https://www.cityoftracy.org/Departments/Community-and-Economic-Development/Building-Safety",
          },
          {
            title: "Business license",
            detail: "Apply for or renew a Tracy business license online.",
            href: "https://www.cityoftracy.org/Departments/Finance/Business-License-Tax",
          },
        ],
      },
      {
        title: "Parks, parties and things to do",
        items: [
          {
            title: "Rent a park, picnic area or room",
            detail:
              "Planning a birthday or a family get-together? See the city's spaces, prices and rental forms.",
            href: "https://www.cityoftracy.org/Departments/Parks-Recreation-Community-Services/Parks-Picnic-Facility-Rentals",
          },
          {
            title: "Classes and camps",
            detail:
              "Swimming, sports, preschool and camps for all ages, with help for families who need it to pay.",
            href: "https://www.cityoftracy.org/Departments/Parks-Recreation-Community-Services/Recreation-Activities",
          },
          {
            title: "Lolly Hansen Senior Center",
            detail: "Classes, events and support for adults 50 and over.",
            href: "https://www.cityoftracy.org/Departments/Parks-Recreation-Community-Services/Lolly-Hansen-Senior-Center",
          },
          {
            title: "City calendar",
            detail:
              "Community events, Grand Theatre shows, public meetings and the days City Hall is closed.",
            href: "https://www.cityoftracy.org/I-Want-To/View/City-Calendar",
          },
          {
            title: "Tracy Library",
            detail: "Hours and programs for the branch on Eaton Avenue.",
            href: "https://www.cityoftracy.org/Departments/Parks-Recreation-Community-Services/Library",
          },
          {
            title: "TRACER bus",
            detail:
              "Routes, schedules and rides for people who can't use the regular bus.",
            href: "https://www.cityoftracy.org/Departments/Public-Works/Traffic-Transportation/TRACERBus-Service",
          },
        ],
      },
    ],
    phones: {
      title: "Numbers to keep handy",
      sourceLabel: "City contact page",
      source: "https://www.cityoftracy.org/Government/Contact-Us",
      note: "Police answer the non-emergency line day and night. City offices close on alternate Fridays.",
      items: [
        {
          label: "Police, not an emergency",
          number: "209-831-6550",
          note: "Tracy Police, 24 hours",
        },
        {
          label: "Water, streets or street lights",
          number: "209-831-6300",
          note: "Public Works, office hours",
        },
        {
          label: "Missed garbage pickup",
          number: "209-835-0601",
          note: "Tracy Disposal",
        },
        {
          label: "Animal services",
          number: "209-831-6364",
          note: "Tuesday to Sunday, 12 to 5:30 PM",
        },
        {
          label: "Water bill questions",
          number: "209-831-6800",
          note: "City utility billing",
        },
        {
          label: "Gas leak or power line down, after 911",
          number: "800-743-5000",
          note: "PG&E",
        },
      ],
    },
  },
  manteca: {
    checked: "December 25, 2026",
    source: "https://www.manteca.gov/",
    groups: [
      {
        title: "Bills, repairs and roads",
        items: [
          {
            title: "Pay your water bill",
            detail:
              "One city bill covers water, sewer and garbage. This page also takes payments for other city bills.",
            href: "https://www.manteca.gov/177/Pay-A-Bill-Online",
          },
          {
            title: "Stop city service",
            detail:
              "Moving out? Send the move-out form so the city can read the meter and close your account.",
            href: "https://www.manteca.gov/278/Discontinue-Service",
          },
          {
            title: "Report a problem to the city",
            detail:
              "Report an issue or file a complaint online, by phone or in person.",
            href: "https://www.manteca.gov/202/Report-an-Issue",
          },
          {
            title: "Garbage, recycling and drop-offs",
            detail:
              "All three carts are collected weekly. Look up your day, and find mattress, battery and e-waste programs.",
            href: "https://www.manteca.gov/397/Waste-Management",
          },
          {
            title: "City news",
            detail: "Announcements from the city.",
            href: "https://www.manteca.gov/CivicAlerts.aspx",
          },
        ],
      },
      {
        title: "Safety, pets and permits",
        items: [
          {
            title: "Storm and outage information",
            detail:
              "Who to call in bad weather, plus the PG&E outage map and alerts.",
            href: "https://www.manteca.gov/194/Alerts-Notifications",
          },
          {
            title: "Animal shelter and services",
            detail:
              "Lost a pet, found a stray or have a barking dog next door? Manteca runs its own shelter.",
            href: "https://www.manteca.gov/347/Animal-Services",
          },
          {
            title: "Building permits",
            detail:
              "Apply for a permit, look up a permit's history or book an inspection online.",
            href: "https://www.manteca.gov/226/Building-Permits",
          },
          {
            title: "Business license",
            detail:
              "Needed to sell or provide a service in Manteca. Check the approvals you need before you pay or sign a lease.",
            href: "https://www.manteca.gov/266/Business-Licenses",
          },
        ],
      },
      {
        title: "Parks, parties and things to do",
        items: [
          {
            title: "Rent a picnic shelter or room",
            detail:
              "Planning a birthday or a family get-together? See the parks, recreation rooms and Transit Center spaces.",
            href: "https://www.manteca.gov/628/Facility-Rentals",
          },
          {
            title: "Classes and activities",
            detail:
              "Sign up for city recreation programs and see the activity guide.",
            href: "https://www.manteca.gov/165/Parks-Recreation-Transit",
          },
          {
            title: "Find a park",
            detail:
              "Addresses for the city's parks, tennis courts, skate park and pool.",
            href: "https://www.manteca.gov/394/Parks-Listing",
          },
          {
            title: "Manteca Senior Center",
            detail:
              "Activities, trips and a fitness center for adults 50 and over, with no membership fee to take part.",
            href: "https://www.manteca.gov/446/Senior-Center",
          },
          {
            title: "Manteca Library",
            detail: "Hours and services for the branch on Center Street.",
            href: "https://www.ssjcpl.org/your-library/locations/manteca",
          },
          {
            title: "Manteca Transit",
            detail: "Bus routes, fares and Dial-a-Ride.",
            href: "https://www.manteca.gov/376/Manteca-Transit",
          },
        ],
      },
    ],
    phones: {
      title: "Numbers to keep handy",
      sourceLabel: "City alerts and contacts page",
      source: "https://www.manteca.gov/194/Alerts-Notifications",
      note: "The city gives the first number for emergencies after hours. The other city numbers are for office hours.",
      items: [
        {
          label: "City emergency after hours",
          number: "209-456-8101",
          note: "Or call 911",
        },
        {
          label: "Water, streets or parks",
          number: "209-456-8400",
          note: "Public Works",
        },
        {
          label: "Animal services",
          number: "209-456-8270",
          note: "Tuesday to Saturday, 10 AM to 4 PM",
        },
        {
          label: "Recreation and park rentals",
          number: "209-456-8600",
          note: "City recreation office",
        },
        { label: "City Hall", number: "209-456-8000", note: "Main line" },
        {
          label: "Gas leak or power line down, after 911",
          number: "800-743-5000",
          note: "PG&E",
        },
      ],
    },
  },
};
