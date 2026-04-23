// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
// Visitar el catálogo con todos los productos
Cypress.Commands.add('visitHome', () => {
  cy.visit('/collections/all')
})

Cypress.Commands.add('getPrices', () => {
  return cy.get('h4').then(($els) => {
    const precios = $els.toArray()
      .map((el) => parseFloat(el.innerText.replace(/[^0-9.]/g, '')))
      .filter((n) => !isNaN(n) && n > 0)
    return precios
  })
})

Cypress.Commands.add('selectSortOption', (option) => {
  if (option === 'Price: Low to High') {
    cy.visit('/collections/all?sort_by=price-ascending')
  } else if (option === 'Price: High to Low') {
    cy.visit('/collections/all?sort_by=price-descending')
  } else {
    cy.visit('/collections/all')
  }
})