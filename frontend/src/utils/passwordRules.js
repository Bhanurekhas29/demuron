// Use this wherever a password is set. The backend enforces the same rules.
export const passwordRules = [
  { label: '8 to 72 characters', test: (value) => value.length >= 8 && new TextEncoder().encode(value).length <= 72 },
  { label: 'At least one capital letter', test: (value) => /[A-Z]/.test(value) },
  { label: 'At least one number', test: (value) => /[0-9]/.test(value) },
  { label: 'At least one special character', test: (value) => /[^A-Za-z0-9]/.test(value) },
];

export const passwordRuleErrors = (value) =>
  passwordRules.filter((rule) => !rule.test(value)).map((rule) => rule.label);
