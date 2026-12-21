export type User = {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Aktif" | "Nonaktif";
};

export type AddUserValues = {
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  password: string;
  active: boolean;
};