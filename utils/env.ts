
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

  get assignmentToken() {
    return required('ASSIGNMENT_TOKEN');
  },

  get email() {
    return required('DEMO_EMAIL');
  },

  get password() {
    return required('DEMO_PASSWORD');
  },

  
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

get crossBrowserAssignmentToken() {
  return required('CROSS_BROWSER_ASSIGNMENT_TOKEN');
},

get crossBrowserEmail() {
  return required('CROSS_BROWSER_EMAIL');
},

get crossBrowserPassword() {
  return required('CROSS_BROWSER_PASSWORD');
},

get fixtureAssignmentToken() {
  return required('FIXTURE_ASSIGNMENT_TOKEN');
},

get advancedAssignmentToken() {
  return required('NEW_ASSIGNMENTTOKEN');
},

get parallelAssignmentToken() {
  return required('PARALLEL_ASSIGNMENT_TOKEN');
},

get parameterizedToken() {
  return required('PARAMETERIZED_TOKEN');
},
get timeoutsAssignmentToken() {
    return required('TIMEOUTS_ASSIGNMENT_TOKEN');
},
get globalSetupAssignmentToken() {
    return required('GLOBAL_SETUP_ASSIGNMENT_TOKEN');
},

get memberUsername() {
    return required('MEMBER_USERNAME');
},

get memberPassword() {
    return required('MEMBER_PASSWORD');
},

get allureAssignmentToken() {
    return required('ALLURE_ASSIGNMENT_TOKEN');
},
};

export const authFile = 'playwright/.auth/user.json';