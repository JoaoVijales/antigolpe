describe('Landing Page', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should display the main heading', () => {
    cy.get('h1').should('contain', 'AntiGolpe')
  })

  it('should have navigation links', () => {
    cy.get('nav').should('be.visible')
    cy.get('nav a').should('have.length.at.least', 1)
  })

  it('should have a hero section', () => {
    cy.get('[data-testid="hero-section"]').should('be.visible')
  })

  it('should have features section', () => {
    cy.get('[data-testid="features-section"]').should('be.visible')
  })

  it('should have pricing section', () => {
    cy.get('[data-testid="pricing-section"]').should('be.visible')
  })

  it('should have footer', () => {
    cy.get('footer').should('be.visible')
  })

  it('should be responsive on mobile', () => {
    cy.viewport('iphone-x')
    cy.get('nav').should('be.visible')
    cy.get('[data-testid="hero-section"]').should('be.visible')
  })

  it('should have working links', () => {
    // Testa se os links não quebram
    cy.get('a').each(($el) => {
      const href = $el.attr('href')
      if (href && href.startsWith('/')) {
        cy.request(href).its('status').should('eq', 200)
      }
    })
  })

  it('should load images correctly', () => {
    cy.get('img').each(($img) => {
      cy.wrap($img).should('be.visible')
      cy.wrap($img).should('have.attr', 'src')
    })
  })
}) 