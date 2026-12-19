  describe("Sécurité XSS", () => {
  it("Un code malveillant dans un avis n'est pas exécuté", () => {
    const espion = cy.stub();                        // créer un espion…
    cy.on("window:alert", espion);                   //  qui surveille les pop-ups (alert)

    cy.request({                                     //se connecter pour obtenir le badge
      method: "POST",
      url: "http://localhost:8081/login",
      body: { username: "test2@test.fr", password: "testtest" },
    }).then((loginResponse) => {
      const token = loginResponse.body.token;

      cy.request({                                   // publier un avis piégé
        method: "POST",
        url: "http://localhost:8081/reviews",
        headers: { Authorization: "Bearer " + token },
        body: {
          title: "Test XSS auto",
          comment: "<img src=x onerror=alert('XSS')>",   // le piège
          rating: 4,
        },
      });
    });

    cy.visit("http://localhost:4200/#/reviews");     // afficher la page des avis
    cy.contains("Test XSS auto");                    //attendre que notre avis soit affiché
    cy.then(() => {                                  // ensuite, vérifier…
      expect(espion).not.to.have.been.called;        //    qu'aucune pop-up ne s'est ouverte
    });
  });
  });
