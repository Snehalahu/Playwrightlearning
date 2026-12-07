

export const parameterizedPage = (query = '') =>
  `/testing/parameterize/lab?a=${process.env.PARAMETERIZED_TOKEN}${query}`;
