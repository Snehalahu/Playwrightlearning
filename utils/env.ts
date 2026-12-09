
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
  get assignmentToken() {
    return required('ASSIGNMENT_TOKEN');
  },

  get email() {
    return required('DEMO_EMAIL');
  },

  get password() {
    return required('DEMO_PASSWORD');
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

  // Assignment 3 - Page Objects and Fixtures
  get shopAssignmentToken() {
    return required('SHOP_ASSIGNMENT_TOKEN');
  },

  get shopEmail() {
    return required('SHOP_EMAIL');
  },

  get shopPassword() {
    return required('SHOP_PASSWORD');
  },
  get annotationsAssignmentToken() {
  return required('ANNOTATIONS_ASSIGNMENT_TOKEN');
},
// Cross Browser Testing
get crossBrowserAssignmentToken() {
  return required('CROSS_BROWSER_ASSIGNMENT_TOKEN');
},

get crossBrowserEmail() {
  return required('CROSS_BROWSER_EMAIL');
},

get crossBrowserPassword() {
  return required('CROSS_BROWSER_PASSWORD');
},
// Advanced Fixtures
get fixtureAssignmentToken() {
  return required('FIXTURE_ASSIGNMENT_TOKEN');
},
// Advanced Annotations
get advancedAssignmentToken() {
  return required('NEW_ASSIGNMENTTOKEN');
},
// Parallel Runs
get parallelAssignmentToken() {
  return required('PARALLEL_ASSIGNMENT_TOKEN');
},// Parameterized Tests
get parameterizedToken() {
  return required('PARAMETERIZED_TOKEN');
},

};