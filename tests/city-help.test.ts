import test from "node:test";
import assert from "node:assert/strict";
import { CITY_HELP } from "../lib/city-help";
import { RESIDENT_CITIES } from "../lib/new-resident";

// The city's own site, plus the booking and alert services it links to.
const OFFICIAL_HOSTS = [
  "www.mountainhouseca.gov",
  "secure.rec1.com",
  "member.everbridge.net",
];

test("city help covers only relaunch cities and links only to official pages", () => {
  const slugs = RESIDENT_CITIES.map((city) => city.slug);
  assert.ok(CITY_HELP["mountain-house"]);
  for (const [slug, help] of Object.entries(CITY_HELP)) {
    assert.ok(slugs.includes(slug));
    const items = help!.groups.flatMap((group) => group.items);
    assert.equal(new Set(items.map((item) => item.title)).size, items.length);
    for (const href of [
      help!.source,
      help!.phones.source,
      ...items.map((item) => item.href),
    ]) {
      const url = new URL(href);
      assert.equal(url.protocol, "https:");
      assert.ok(OFFICIAL_HOSTS.includes(url.host), href);
    }
  }
});

test("city help phone numbers are dialable and never replace 911", () => {
  for (const help of Object.values(CITY_HELP))
    for (const phone of help!.phones.items)
      assert.match(phone.number, /^\d{3}-\d{3}-\d{4}$/);
});
