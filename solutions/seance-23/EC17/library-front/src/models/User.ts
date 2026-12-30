export type LoginUser = {
    email: string;
    password: string;
}

export type RegisterUser = {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
}

export interface User {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    role: "user" | "admin";
  }