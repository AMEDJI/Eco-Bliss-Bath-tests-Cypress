describe("Smoke tests", () => {

  it("La page de connexion affiche les champs et le bouton", () => {
    cy.visit("http://localhost:4200");                                   // ouvrir le site
    cy.get('[data-cy="nav-link-login"]').click();                        // aller sur la page de connexion
    cy.get('[data-cy="login-input-username"]').should("be.visible");     // le champ Email est présent
    cy.get('[data-cy="login-input-password"]').should("be.visible");     // le champ Mot de passe est présent
    cy.get('[data-cy="login-submit"]').should("be.visible");             // le bouton Se connecter est présent
  });

  it("Connectée, la fiche produit affiche le bouton Ajouter au panier", () => {
    cy.fixture("user").then((user) => {                                  // lire la fiche user.json
      cy.login(user.email, user.password);                               // se connecter
    });
    cy.get('[data-cy="nav-link-cart"]').should("be.visible");            // attendre la fin de la connexion

    cy.visit("http://localhost:4200/#/products/6");                      // ouvrir une fiche produit
    cy.get('[data-cy="detail-product-add"]').should("be.visible");       // le bouton Ajouter au panier est présent
  });

  it("La fiche produit affiche le champ de disponibilité du produit", () => {
    cy.visit("http://localhost:4200/#/products/6");                      // ouvrir une fiche produit (« Dans la forêt »)
    cy.get('[data-cy="detail-product-stock"]')                           // trouver le champ de disponibilité
      .should("be.visible")                                              // il est présent et visible
      .and("contain", "en stock");                                       // il affiche bien la disponibilité (ex. « 12 en stock »)
  });

});