import { test } from "node:test";
import assert from "node:assert/strict";
import { moveToCity, addRole, updateUserInList, removeUser, type User } from "./02-immutable-update.ts";

const makeUser = (id: number): User => ({
  id,
  name: `User ${id}`,
  email: `u${id}@example.com`,
  address: { street: "1 Main St", city: "Hyderabad", zip: "500001" },
  roles: ["viewer"],
});

test("moveToCity changes only the city and does not mutate", () => {
  const user = Object.freeze(makeUser(1));
  Object.freeze(user.address);
  const moved = moveToCity(user, "Pune");
  assert.equal(moved.address.city, "Pune");
  assert.equal(user.address.city, "Hyderabad");
  assert.notEqual(moved, user);
  assert.notEqual(moved.address, user.address);
  assert.equal(moved.roles, user.roles, "roles did not change, so keep the same reference");
  assert.equal(moved.address.zip, "500001");
});

test("addRole adds a role immutably", () => {
  const user = Object.freeze(makeUser(1));
  Object.freeze(user.roles);
  const admin = addRole(user, "admin");
  assert.deepEqual(admin.roles, ["viewer", "admin"]);
  assert.deepEqual(user.roles, ["viewer"]);
  assert.equal(admin.address, user.address);
});

test("addRole returns the same object when nothing changes", () => {
  const user = makeUser(1);
  assert.equal(addRole(user, "viewer"), user);
});

test("updateUserInList replaces one user and shares the rest", () => {
  const users = Object.freeze([makeUser(1), makeUser(2), makeUser(3)]) as User[];
  const next = updateUserInList(users, 2, { name: "Naveen" });
  assert.notEqual(next, users);
  assert.equal(next[1]?.name, "Naveen");
  assert.equal(next[1]?.email, "u2@example.com");
  assert.equal(users[1]?.name, "User 2");
  assert.equal(next[0], users[0]);
  assert.equal(next[2], users[2]);
});

test("updateUserInList returns the original array for an unknown id", () => {
  const users = [makeUser(1)];
  assert.equal(updateUserInList(users, 99, { name: "x" }), users);
});

test("removeUser returns a tuple", () => {
  const users = Object.freeze([makeUser(1), makeUser(2)]) as User[];
  const [removed, rest] = removeUser(users, 1);
  assert.equal(removed, users[0]);
  assert.deepEqual(rest.map((u) => u.id), [2]);
  const [none, same] = removeUser(users, 42);
  assert.equal(none, undefined);
  assert.equal(same.length, 2);
});
