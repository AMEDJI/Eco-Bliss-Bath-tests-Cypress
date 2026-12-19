describe("Panier", () => {

  it("Ajouter un produit disponible l'affiche dans le panier", () => {
    cy.fixture("user").then((user) => {                                  // se connecter
      cy.login(user.email, user.password);
    });
    cy.get('[data-cy="nav-link-cart"]').should("be.visible");            // attendre que la connexion soit terminée

    cy.visit("http://localhost:4200/#/products/6");                      // ouvrir la fiche « Dans la forêt »
    cy.get('[data-cy="detail-product-quantity"]').clear().type("1");     // vider le champ quantité, puis taper 1
    cy.get('[data-cy="detail-product-add"]').click();                    // cliquer sur « Ajouter au panier »

    cy.get('[data-cy="cart-line"]').should("contain", "Dans la forêt");  // le produit est dans le panier
  });

  it("Ajouter 1 produit diminue le stock de 1", () => {
    cy.fixture("user").then((user) => {
      cy.login(user.email, user.password);
    });
    cy.get('[data-cy="nav-link-cart"]').should("be.visible");            // attendre la fin de la connexion

    cy.visit("http://localhost:4200/#/products/6");                      // fiche « Dans la forêt »
    cy.get('[data-cy="detail-product-stock"]')
      .invoke("text")
      .should("match", /^\s*-?\d+/)                                      // AVANT : attendre que le nombre soit affiché
      .then((texteAvant) => {
        const stockAvant = parseInt(texteAvant);                         // ex. 12
        expect(stockAvant).to.be.greaterThan(0);                         // précondition : le produit est disponible

        cy.get('[data-cy="detail-product-quantity"]').clear().type("1");
        cy.get('[data-cy="detail-product-add"]').click();
        cy.get('[data-cy="cart-line"]').should("contain", "Dans la forêt");  // l'ajout est fait

        cy.visit("http://localhost:4200/#/products/6");                  // revenir sur la fiche
        cy.get('[data-cy="detail-product-stock"]')
          .invoke("text")
          .should("match", /^\s*-?\d+/)                                  // APRÈS : attendre que le nombre soit affiché
          .then((texteApres) => {
            const stockApres = parseInt(texteApres);                     // ex. 11
            expect(stockApres).to.eq(stockAvant - 1);                    // le stock a baissé de 1
          });
      });
  });

  it("Ajouter une quantité de 21 (au-delà de la limite de 20) est refusé", () => {
    cy.fixture("user").then((user) => {
      cy.login(user.email, user.password);
    });
    cy.get('[data-cy="nav-link-cart"]').should("be.visible");

    cy.intercept("PUT", "**/orders/add").as("ajoutPanier");              // espionner la requête d'ajout au panier

    cy.visit("http://localhost:4200/#/products/5");                      // fiche « Poussière de lune »
    cy.get('[data-cy="detail-product-stock"]').invoke("text").should("match", /^\s*-?\d+/);   // attendre la fiche
    cy.get('[data-cy="detail-product-quantity"]').clear().type("21");
    cy.get('[data-cy="detail-product-add"]').click();

    cy.wait("@ajoutPanier")                                              // attendre la réponse du serveur (API)
      .its("response.statusCode")                                        // lire son code
      .should("not.eq", 200);                                            // attendu : l'ajout de 21 doit être REFUSÉ
  });

  it("Ajouter un produit en rupture de stock est refusé", () => {
    cy.fixture("user").then((user) => {
      cy.login(user.email, user.password);
    });
    cy.get('[data-cy="nav-link-cart"]').should("be.visible");

    cy.intercept("PUT", "**/orders/add").as("ajoutPanier");              // espionner la requête d'ajout au panier

    cy.visit("http://localhost:4200/#/products/3");                      // fiche « Sentiments printaniers » (stock négatif)
    cy.get('[data-cy="detail-product-stock"]').invoke("text").should("match", /^\s*-?\d+/);   // attendre la fiche
    cy.get('[data-cy="detail-product-quantity"]').clear().type("1");
    cy.get('[data-cy="detail-product-add"]').click();

    cy.wait("@ajoutPanier")                                              // attendre la réponse du serveur (API)
      .its("response.statusCode")                                        // lire son code
      .should("not.eq", 200);                                            // attendu : l'ajout d'un produit en rupture doit être REFUSÉ
  });

});