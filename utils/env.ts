
function required(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

export const env = {

  // Common configuration
  get baseUrl() {
    return required('BASE_URL');
  },

  // Assignment 1 - Framework Setup
  get email() {
    return required('DEMO_EMAIL');
  },

  get password() {
    return required('DEMO_PASSWORD');
  },

  get assignmentToken() {
    return required('ASSIGNMENT_TOKEN');
  },

  // Assignment 2 - UI Automation
  get uiAssignmentToken() {
    return required('UI_ASSIGNMENT_TOKEN');
  },

  get uiLoginEmail() {
    return required('UI_LOGIN_EMAIL');
  },

  get uiLoginPassword() {
    return required('UI_LOGIN_PASSWORD');
  },

  get uiSignupName() {
    return required('UI_SIGNUP_NAME');
  },

  get uiSignupEmail() {
    return required('UI_SIGNUP_EMAIL');
  },

  get uiSignupPassword() {
    return required('UI_SIGNUP_PASSWORD');
  },

};
