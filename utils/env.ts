function required(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

export const env = {
  get baseUrl() {
    return required('BASE_URL');
  },

  get email() {
    return required('DEMO_EMAIL');
  },

  get password() {
    return required('DEMO_PASSWORD');
  },

  get assignmentToken() {
    return required('ASSIGNMENT_TOKEN');
  },
};