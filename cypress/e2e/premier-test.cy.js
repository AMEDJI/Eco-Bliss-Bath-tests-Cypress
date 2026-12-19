describe("Mon premier test", () => {
    it("La page d'accueil affiche le lien de connexion",() => {
    cy.visit("http://localhost:4200");
    cy.get('[data-cy="nav-link-login"]').should("be.visible");
    });
});