import { MIN_PASSWORD_LENGTH } from "./constants";

export type PasswordStrength = {
  /** 0 = vide, 1 = faible, 2 = moyen, 3 = fort */
  level: 0 | 1 | 2 | 3;
  label: "" | "faible" | "moyen" | "fort";
};

export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) return { level: 0, label: "" };

  const classes = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((re) => re.test(password)).length;

  if (password.length < MIN_PASSWORD_LENGTH || classes < 2) return { level: 1, label: "faible" };
  if (password.length >= 12 && classes >= 3) return { level: 3, label: "fort" };
  return { level: 2, label: "moyen" };
}
