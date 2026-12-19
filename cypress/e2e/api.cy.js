describe("Tests API" , () => {
    it ("Get /orders sans connexion renvoie une erreur 401" , () => {
        cy.request ({
            method: "GET",                                       // lire une information
            url: "http://localhost:8081/orders",                 // adresse de l'arrière-boutique (backend)
            failOnStatusCode: false,                             // ne pas s'arrêter sur un code d'erreur
        }).then((response) => {                                  // avec la réponse reçue
            expect(response.status).to.eq(401);                  //vérifier que le code est 401
    });
 });

    it ("GET /products/9 renvoie la fiche du produit" , () => {
        cy.request ({
            method: "GET",                                       // lire une information
            url: "http://localhost:8081/products/9",                 // adresse de l'arrière-boutique (backend)
        }).then((response) => {                                  // avec la réponse reçue
            expect(response.status).to.eq(200);                  //vérifier que le code est 200
            expect(response.body.id).to.eq(9);                          // vérifier que l'id de la fiche reçue est 9        
    });
  });
});

  it("POST /login avec un utilisateur connu renvoie 200 et un token", () => {
    cy.request({
      method: "POST",                              // envoyer des données
      url: "http://localhost:8081/login",
      body: {                                      // le contenu envoyé (le Request body du Swagger)
        username: "test2@test.fr",
        password: "testtest",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);                   // connexion acceptée
      expect(response.body).to.have.property("token");      // la réponse contient bien un token
    });
  });

    it("POST /login avec un utilisateur inconnu renvoie 401", () => {
      cy.request({
      method: "POST",                              // envoie des données
      url: "http://localhost:8081/login",
      failOnStatusCode: false ,
      body: {                                      // login non valide
        username: "test1@test.fr",
        password: "@tester.",
      },
    }).then((response) => {
      expect(response.status).to.eq(401);                         // connexion refuser
      expect(response.body).to.not.have.property("token");       // la réponse ne contient pas le token

  });
});

    it("GET /orders connectée renvoie le panier", () => {
    cy.request({                                                       // se connecter pour obtenir le badge
      method: "POST",
      url: "http://localhost:8081/login",
      body: { username: "test2@test.fr", password: "testtest" },
    }).then((loginResponse) => {
      const token = loginResponse.body.token;                          // ranger le badge dans une boîte « token »

      cy.request({                                                   // lire le panier en montrant le badge
        method: "GET",
        url: "http://localhost:8081/orders",
        headers: { Authorization: "Bearer " + token },              // le badge, présenté au vigile
      }).then((response) => {
        expect(response.status).to.eq(200);                        // accès autorisé
        expect(response.body).to.have.property("orderLines");     // la réponse contient bien les lignes du panier
      });
    });
});

  it("PUT /orders/add ajoute un produit disponible au panier", () => {
    cy.request({                                              // 1. se connecter pour obtenir le badge
      method: "POST",
      url: "http://localhost:8081/login",
      body: { username: "test2@test.fr", password: "testtest" },
    }).then((loginResponse) => {
      const token = loginResponse.body.token;                 // ranger le badge

      cy.request({                                            // ajouter le produit en montrant le badge
        method: "PUT",
        url: "http://localhost:8081/orders/add",
        headers: { Authorization: "Bearer " + token },        // l'étiquette : le badge
        body: { product: 10, quantity: 1 },                   // le contenu : produit n° 10, quantité 1
      }).then((response) => {
        expect(response.status).to.eq(200);                       // ajout accepté
        expect(response.body).to.have.property("orderLines");     // la réponse contient les lignes du panier
      });
    });
});

    it("PUT /orders/add refuse un produit en rupture de stock", () => {
    cy.request({                                              // se connecter pour obtenir le badge
      method: "POST",
      url: "http://localhost:8081/login",
      body: { username: "test2@test.fr", password: "testtest" },
    }).then((loginResponse) => {
      const token = loginResponse.body.token;                 // ranger le badge

      cy.request({                                            // ajouter le produit en montrant le badge
        method: "PUT",
        url: "http://localhost:8081/orders/add",
        headers: { Authorization: "Bearer " + token },        // l'étiquette : le badge
        body: { product: 3, quantity: 1 },                    // le contenu : produit n° 3, quantité -8Ò
        failOnStatusCode: false                        
      }).then((response) => {
        expect(response.status).to.not.eq(200);                    // l'ajout d'un produit en rupture ne doit PAS être accepté
      });
    });
});

      it("POST /reviews ajoute un avis", () => {
    cy.request({                                              // se connecter pour obtenir le badge
      method: "POST",
      url: "http://localhost:8081/login",
      body: { username: "test2@test.fr", password: "testtest" },
    }).then((loginResponse) => {
      const token = loginResponse.body.token;                 // ranger le badge

      cy.request({                                            // publier un avis
        method: "POST",
        url: "http://localhost:8081/reviews",
        headers: { Authorization: "Bearer " + token },        // l'étiquette : le badge
        body: { title: "Très bon savon", comment: "Il sent très bon et laisse la peau douce", rating: 5 },              // le contenu : commentaire, étoile, et le titre du commentaire
      }).then((response) => {
        expect(response.status).to.eq(200);                   
        expect(response.body.rating).to.eq(5);                 // Vérification des étoiles
        expect(response.body.title).to.eq("Très bon savon");    // Vérification du titre
        expect(response.body.comment).to.eq("Il sent très bon et laisse la peau douce");    // Vérification du contenu 

      });
    });
});

