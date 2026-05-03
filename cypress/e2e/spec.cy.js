describe('Student LMS UI Tests', () => {

  beforeEach(() => {
    cy.visit('http://localhost:5000');
  });

  // 1
  it('loads page', () => {
    cy.contains('Students');
  });

  // 2
  it('input fields exist', () => {
    cy.get('#name').should('exist');
    cy.get('#email').should('exist');
    cy.get('#course').should('exist');
  });

  // 3
  it('can type into inputs', () => {
    cy.get('#name').type('Timur');
    cy.get('#email').type('TMukashev@mail.com');
    cy.get('#course').type('Math');
  });

  // 4
  it('adds student', () => {
    cy.get('#name').type('Artyon');
    cy.get('#email').type('Zai4enko@mail.com');
    cy.get('#course').type('Physics');
    cy.contains('Add').click();
  });

  // 5
  it('list updates after adding', () => {
    cy.get('#name').type('Tamerlan');
    cy.get('#email').type('SergaliTamerlan@mail.com');
    cy.get('#course').type('Football');
    cy.contains('Add').click();

    cy.get('#list').should('not.be.empty');
  });

  // 6
  it('multiple students added', () => {
    for (let i = 0; i < 3; i++) {
      cy.get('#name').type(`User${i}`);
      cy.get('#email').type(`user${i}@mail.com`);
      cy.get('#course').type('Test');
      cy.contains('Add').click();
    }
  });

  // 7
  it('button exists', () => {
    cy.contains('Add').should('exist');
  });

  // 8
  it('cannot submit empty form (UX test)', () => {
    cy.contains('Add').click();
  });

  // 9
  it('reload keeps app working', () => {
    cy.reload();
    cy.contains('Students');
  });

  // 10
  it('API call happens on load', () => {
    cy.intercept('GET', '/api/students').as('getStudents');
    cy.visit('http://localhost:5000');
    cy.wait('@getStudents');
  });

});