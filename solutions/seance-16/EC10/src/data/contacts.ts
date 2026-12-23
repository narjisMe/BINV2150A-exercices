export type Contact = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
};

export const contacts: Contact[] = [
  { id: 1, firstName: "Alice", lastName: "Dupont", email: "alice.dupont@example.com" },
  { id: 2, firstName: "Karim", lastName: "Benali", email: "karim.benali@example.com" },
  { id: 3, firstName: "Sofia", lastName: "Martin", email: "sofia.martin@example.com" },
  { id: 4, firstName: "Lucas", lastName: "Peeters", email: "lucas.peeters@example.com" },
];
