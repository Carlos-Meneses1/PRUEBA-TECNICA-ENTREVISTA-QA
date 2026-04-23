describe('Ordenamiento de precios', () => {

  beforeEach(() => {
    cy.visitHome()
  })

  it('Debe ordenar productos de menor a mayor', () => {
    cy.selectSortOption('Price: Low to High')

    cy.getPrices().then((precios) => {
      const ordenados = [...precios].sort((a, b) => a - b)
      expect(precios).to.deep.equal(ordenados)
    })
  })

  it('El primer producto debe ser el más barato', () => {
    cy.selectSortOption('Price: Low to High')

    cy.getPrices().then((precios) => {
      const minimo = Math.min(...precios)
      expect(precios[0]).to.equal(minimo)
    })
  })

})