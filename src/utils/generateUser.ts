export function generateUser() {
  const id = Date.now();

  return {
    id,
    username: "user_" + id,
    name: "John Doe",
    email: `user${id}@mail.com`,
    address: "Unknown street",
    sex: "male",
    birthday: "2000-01-01",
  };
}
