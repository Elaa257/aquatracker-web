describe("Login", () => {
  beforeEach(() => {
    cy.visit("/login");
  });

  it("shows the login form", () => {
    cy.get("[data-cy=login-name]").should("be.visible");
    cy.get("[data-cy=login-password]").should("be.visible");
    cy.get("[data-cy=login-submit]").should("be.visible");
  });

  it("shows an error for wrong credentials", () => {
    cy.get("[data-cy=login-name]").type("WrongUser");
    cy.get("[data-cy=login-password]").type("wrongpassword");
    cy.get("[data-cy=login-submit]").click();
    cy.get("[data-cy=login-error]").should("be.visible");
  });

  it("logs in as SilasTrainer and redirects to profile", () => {
    cy.get("[data-cy=login-name]").type("SilasTrainer");
    cy.get("[data-cy=login-password]").type("deinPasswort");
    cy.get("[data-cy=login-submit]").click();
    cy.url().should("include", "/profile");
  });

  it("logs in as SilasParent and redirects to profile", () => {
    cy.get("[data-cy=login-name]").type("SilasParent");
    cy.get("[data-cy=login-password]").type("deinPasswort");
    cy.get("[data-cy=login-submit]").click();
    cy.url().should("include", "/profile");
  });

  it("logs in as SilasChildA and redirects to profile", () => {
    cy.get("[data-cy=login-name]").type("SilasChildA");
    cy.get("[data-cy=login-password]").type("deinPasswort");
    cy.get("[data-cy=login-submit]").click();
    cy.url().should("include", "/profile");
  });
});
