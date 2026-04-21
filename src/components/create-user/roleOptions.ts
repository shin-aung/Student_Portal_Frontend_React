import type { UserRole } from "../../types/users";

export const roleOptions: { label: string; value: UserRole }[] = [
  { label: "Student", value: "student" },
  { label: "Teacher", value: "teacher" },
  { label: "Admin", value: "admin" },
  { label: "Super Admin", value: "super_admin" },
  { label: "Parent", value: "parent" },
];