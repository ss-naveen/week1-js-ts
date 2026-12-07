// Exercise 2: Immutable updates (JS has no value-type structs).
//
// In Swift, `var copy = user; copy.address.city = "Pune"` never touches `user`,
// because structs are copied. In JS every object and array is a reference.
// React and Redux/Zustand rely on you NEVER mutating state: they compare
// references (old === new) to decide whether anything changed.
//
// Implement the functions below WITHOUT mutating any input.
// Use spread (...), destructuring, map/filter. No structuredClone, no JSON tricks,
// no lodash. Copy only what changes ("structural sharing").
//
// Run the tests:  npm run day1

export interface Address {
  street: string;
  city: string;
  zip: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  address: Address;
  roles: string[];
}

/** Return a new user with the city changed. Everything that did not change
 *  (e.g. `roles`) must be the SAME reference as before. */
export function moveToCity(user: User, city: string): User {
  throw new Error("TODO: implement moveToCity");
}

/** Return a new user with `role` added, unless it is already there.
 *  If nothing changes, return the ORIGINAL user object (same reference),
 *  so a React component would skip a re-render. */
export function addRole(user: User, role: string): User {
  throw new Error("TODO: implement addRole");
}

/** Return a new list where the user with `id` has the given fields replaced.
 *  Other users must keep their original references. Unknown id: return the original array. */
export function updateUserInList(
  users: User[],
  id: number,
  changes: { name?: string; email?: string },
): User[] {
  throw new Error("TODO: implement updateUserInList");
}

/** Remove the user with `id`, and return [removedUser | undefined, remainingUsers].
 *  Use destructuring to return the tuple. */
export function removeUser(users: User[], id: number): [User | undefined, User[]] {
  throw new Error("TODO: implement removeUser");
}
