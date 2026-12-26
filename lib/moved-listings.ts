// A hidden duplicate whose real listing is public. Add an entry only after the
// listing data work confirms both records describe the same business location.
// All were recorded as duplicates in the December 24, 2026 listing review; each
// public listing was read back live on December 26, 2026. Left out: duplicates
// with more than one possible branch in the city.
const MOVED: Record<string, string> = {
  // Lathrop
  'de018ab8-d4be-4cf7-b486-0d73ee51874f': '89a87bd3-fcfa-4141-996a-5d4e5dd62326', // Carl's Jr.
  '12894b4f-eadd-4337-b01d-716f434ae725': 'b90d8e1c-f15c-43ca-8ae2-c0b6718efa1a', // Target
  '6cce4fc0-8426-4cbf-945e-617ad6e42ba3': 'aa02a19d-2ee2-4995-b75b-5399b76324c9', // Lathrop Veterinary Center
  'd1379a4a-31f8-40ce-a75b-42d77b96be43': '3a9fe3d7-1cd0-4e0c-a6a3-8cf76f12dfa6', // River Islands Technology Academy
  '685d9801-ae7d-4546-beca-76fda2d991b4': 'd351cbb7-cefa-4477-b1c1-aa355da2c027', // Lathrop Urgent Care
  // Manteca
  '38910332-cbe3-4b2f-b4ab-8fd9e265ae0f': 'c2376f81-32eb-49f9-a9b6-6dae91b40f68', // In-N-Out Burger
  '6895a4e1-32e8-48d5-a137-bdb337b4a4e9': 'd0ff693f-d08e-4b07-b871-ed6c4263fa0f', // Applebee's
  '6a1c3895-f019-4c50-af1c-ea16b6d6769a': '51f0b45a-936e-4729-b30a-1966a0e12fa0', // Red Robin
  '60848f91-8c1f-449e-911a-5aea0840cd43': '5cf45f22-7624-459c-af8b-80008e828ab0', // Habit Burger & Grill
  'ea50f5d3-244f-4d9d-bac1-3b22251bde69': 'bae67907-f956-423c-ac50-fc83cda06d0a', // Panera Bread
  'c47f709e-08b9-4a05-b036-b5904719b856': '29bb566a-18fc-479c-aa27-366c3ef83f1b', // Raising Cane's
  'e9fa1328-96d8-404c-9042-b48d6df1aeb9': '9e71914a-7617-4275-9dc6-6804a8239077', // Wingstop
  '149d69db-b037-47c5-a585-214df25957ee': '2fe4581c-e4f3-47f6-bcfa-d31cf1f6e873', // Denny's
  '647c9e26-3823-4894-8581-523e0f593b03': 'f680a6dc-dafb-44d9-bc74-cd96e1779195', // IHOP
  '7d75ce16-9e15-4152-adb5-67c980a94bc3': '80d7f4ce-5680-4471-8c5d-c0050186e7db', // The Home Depot
  'df04c86f-b0ee-4eca-9bff-e8e1fa18b0e2': 'c3274bd3-d60d-4e45-931e-4b762bf29577', // PetSmart
  '4935397d-fcd3-41f0-b2fa-64be7203880a': 'b02d8843-b6a0-4a3e-a261-601ed36f3b3e', // Walmart Supercenter
  '8836145b-8da6-4b93-8ec1-06466b8199f0': '11896764-de4a-4c89-ac0d-21ea81ddcebf', // Jiffy Lube
  '0adec894-ee64-46a8-bba3-d0cacb835627': '35556398-132f-43f2-8063-7c5c03da8ec9', // Manteca Veterinary Hospital
  'ad2e1ec0-64fb-4c97-9517-645ded12bf69': '35556398-132f-43f2-8063-7c5c03da8ec9', // Manteca Veterinary Hospital
  '8b63be11-8785-4054-a9e5-6dfd080c64e9': '3c4645e7-965e-4c1f-a9d0-b24782469f86', // Valley Chiropractic Center
  '49411c59-0222-45c6-9471-b2eca32a46a5': '3c4645e7-965e-4c1f-a9d0-b24782469f86', // Valley Chiropractic Center
  'd2f05ce2-2440-4231-be1f-26bcdba27e23': 'aea50b94-f9d9-4faa-b08b-89bd46ed66dc', // Molly Maid
  'bfd07fd2-c8ac-40f7-9036-ac586ddefe7a': '5f6a961f-ec87-4372-a120-935ae4cea322', // Central Valley Veterinary Hospital
  '652ab168-b0d4-45cb-99e9-85789a1799fc': '78dd1587-dae6-4de1-85f5-0a2e57b56dff', // Kia Country of Manteca
  'd5cc4436-1c0c-4b2d-813a-7ac53ffa067a': 'b453407f-20b0-4c7d-ad3d-8dbe4fe1737f', // Black Bear Diner
  '9e03fbaa-876a-4188-8e9b-ce735ae5333f': 'c0372aef-03c6-4e45-a437-00806c4dfb7c', // Guidos Pizza
  // Tracy
  'd0821b3f-61c7-455d-a11d-6da254844bb9': '4b2abf36-68be-4b40-aac4-f7e463642782', // PetSmart
  'a09207f6-d2df-4128-9cf3-27726b440891': '9e14ae49-35b5-4e3f-90da-31c6f801227f', // In-N-Out Burger
  '6f370e4b-e982-47f9-878a-9fbfd514c142': '4461e052-e45a-4cac-a887-64ba1a25353e', // Applebee's
  '146f3669-aaca-4041-a371-3bf9a34b0fb9': 'dfcbdf83-470b-4bbe-9b04-0d6d82a3448c', // Chili's
  'f363c2d1-1856-4158-a222-640ee65f0e29': 'a29ceaa9-1fdf-46a1-88b2-81130e3c8700', // Olive Garden
  'a56065a3-6ab2-4170-9b0b-c285ad881aff': 'd3623306-5769-4767-bf1d-bdf9c5478943', // Habit Burger & Grill
  '4b77e41f-aa93-41d3-b210-13d4491f7fe6': 'd3623306-5769-4767-bf1d-bdf9c5478943', // Habit Burger & Grill
  '93020703-8428-4f43-beba-aa1df06a8b9f': '487ffb79-9ccf-4bc6-9f80-0cfd6dade77e', // Carl's Jr.
  '6ee79f7c-759e-4834-873b-525c2a80b8a0': 'ad50dcb4-9e17-4b93-b377-04bec382ef54', // Golden Corral
  'f2a028d1-5fc8-4216-aaac-3ac265f59fff': 'bed8d5ae-4626-4b03-900a-5df785649973', // Panera Bread
  'ff50189d-6c49-4c6c-8ad9-1fae6d2f089a': '52ae5f42-2b20-4e58-897a-a2a3861fa3bb', // Planet Fitness
  '374962b6-01f9-4486-9123-ce238b0e6402': 'b48b70c4-f689-4ab3-81b2-09e5ac69466a', // Ulta Beauty
  '5a03c812-95c7-4bc6-8c99-041a59fddf0e': '48ebda4b-01ea-4da5-a33d-7afd7164677e', // Tracy Toyota
  '09833291-f90e-4d3d-8ec9-b273388a9469': '52c27ecd-534d-466f-9073-26ef4c26cd9e', // Tracy Chiropractic
  'd3fec922-47bf-46b6-bd23-bb2f5c03675d': '09ba401c-3b6f-4883-9a68-01f57093b440', // Tracy Ford
  '4204fda5-389c-4767-88c2-3c37197196e3': 'e8515112-fdb1-4276-a16c-4bd431b4722a', // Pho Saigon
  '4d260851-deab-46ec-91d7-e081f8e8be7f': '81a845ba-f0e5-4850-8877-84c489c601ee', // Black Bear Diner
}
export const MOVED_LISTINGS: Readonly<Record<string, string>> = MOVED
export function movedListing(id: string): string | null {
  return Object.prototype.hasOwnProperty.call(MOVED, id) ? `/business/${MOVED[id]}` : null
}
