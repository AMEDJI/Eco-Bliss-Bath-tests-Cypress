describe("connexion",() =>{
    it("Se connecter avec le compte de test affiche le lien Mon panier" ,() => {
    cy.fixture("user").then((user) => {            // ouvrir la fiche user.json
      cy.login(user.email, user.password);         // se connecter avec ses données
    });    
    cy.get('[data-cy="nav-link-cart"]').should("be.visible"); //vérifier qu'on est connectée
    })


it("Se connecter avec un mauvais mot de passe affiche un message d'erreur" ,() => {
    cy.login("test2@test.fr", "@Mauvais1");                 // valeurs seulement, dans l'ordre : email, mot de passe
    cy.get('[data-cy="login-errors"]').should("be.visible");                     // le message d'erreur s'affiche
    cy.get('[data-cy="login-errors"]').should("contain", "Identifiants incorrects"); // avec le bon texte
    cy.get('[data-cy="nav-link-cart"]').should("not.exist");                     // pas connectée : pas de lien Mon panier
  });  
});




