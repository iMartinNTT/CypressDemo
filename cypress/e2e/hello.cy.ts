describe('Application Load Test', () => {
    it('URL load the application successfully', () => {
        cy.visit('/index.htm');
        cy.contains('Experience the difference'); //Do one assertion
    });

    it('Login negative test scenario', () => {
        cy.visit('/index.htm');
        cy.get('input[name="username"]').type('invaliduser');
        cy.get('input[name="password"]').type('invalidpass');
        cy.get('input[type="submit"]').click();
        cy.contains('Error');
        let warningText="The username and password could not be verified.";
        cy.get('p.error').should('be.visible').and('contain.text', warningText);
    });
});
