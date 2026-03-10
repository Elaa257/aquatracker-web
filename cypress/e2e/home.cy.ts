describe("Home page", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("shows the Documentation link", () => {
    cy.contains("a", "Documentation").should("be.visible");
  });
});
