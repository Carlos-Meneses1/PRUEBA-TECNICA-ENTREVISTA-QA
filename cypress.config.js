const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl:'https://sauce-demo.myshopify.com/',
    video:true,
    screenshotOnRunFailure:true,
    defaultCommandTimeout:8000,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
