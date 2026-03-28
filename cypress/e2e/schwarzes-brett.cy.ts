// ─── Run-ID: isoliert Testdaten pro Lauf, verhindert Konflikte bei parallelen Runs ──
const RUN_ID = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
/** Präfixiert einen Testtitel mit der Run-ID. */
const T = (name: string) => `[${RUN_ID}] ${name}`;

// ─── Benutzer ────────────────────────────────────────────────────────────────
const TRAINER = { name: "SilasTrainer", password: "deinPasswort" };
const PARENT = { name: "SilasParent", password: "deinPasswort" };
const CHILD = { name: "SilasChildA", password: "deinPasswort" };

// ─── Hilfsfunktionen ─────────────────────────────────────────────────────────

function login(user: { name: string; password: string }) {
  cy.session(user.name, () => {
    cy.visit("/login");
    cy.get("[data-cy=login-name]").clear().type(user.name);
    cy.get("[data-cy=login-password]").clear().type(user.password);
    cy.get("[data-cy=login-submit]").click();
    cy.url().should("include", "/profile");
  });
}

/**
 * Öffnet das Drei-Punkte-Menü eines Beitrags und klickt die gewünschte Aktion.
 * Benutzt .find() statt within(), damit headlessui das Menü nicht vorzeitig schließt.
 */
function openPostMenu(
  postTitle: string,
  action: "post-delete" | "post-report" | "post-edit",
) {
  cy.contains("[data-cy=post] h2", postTitle)
    .parents("[data-cy=post]")
    .find("[data-cy=post-menu-btn]")
    .click();
  cy.get(`[data-cy=${action}]`).should("be.visible").click();
}

/** Löscht alle Beiträge mit diesem Titel (inkl. Duplikaten aus früheren Läufen). */
function deletePostByTitle(postTitle: string) {
  cy.get("body").then(($body) => {
    const matching = $body
      .find("[data-cy=post] h2")
      .filter((_, el) => (el.textContent ?? "").includes(postTitle));

    if (matching.length === 0) return;

    const countBefore = matching.length;

    cy.contains("[data-cy=post] h2", postTitle)
      .parents("[data-cy=post]")
      .find("[data-cy=post-menu-btn]")
      .click();
    cy.get("[data-cy=post-delete]").should("be.visible").click();
    cy.get("[data-cy=modal-submit]").click();

    // Wait for the count of matching titles to decrease, then recurse
    cy.get("[data-cy=post] h2").should(($els) => {
      const remaining = $els.filter((_, el) =>
        (el.textContent ?? "").includes(postTitle),
      );
      expect(remaining.length).to.be.lessThan(countBefore);
    });

    deletePostByTitle(postTitle);
  });
}

// ─── US-11: Schwarzes Brett einsehen und navigieren ──────────────────────────

describe("US-11: Schwarzes Brett einsehen und navigieren", () => {
  it("Trainer sieht alle vier Tabs nach dem Login", () => {
    login(TRAINER);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verband]").should("be.visible");
    cy.get("[data-cy=tab-verein]").should("be.visible");
    cy.get("[data-cy=tab-gruppe]").should("be.visible");
    cy.get('[data-cy="tab-gemeldete-beiträge"]').should("be.visible");
  });

  it("Elternteil sieht Verband, Verein, Gruppe – aber keinen Gemeldete-Tab", () => {
    login(PARENT);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verband]").should("be.visible");
    cy.get("[data-cy=tab-verein]").should("be.visible");
    cy.get("[data-cy=tab-gruppe]").should("be.visible");
    cy.get('[data-cy="tab-gemeldete-beiträge"]').should("not.exist");
  });

  it("Kind-Account sieht 'Kein Zugriff' auf dem Schwarzen Brett", () => {
    login(CHILD);
    cy.visit("/schwarzes-brett");
    cy.contains("Kein Zugriff").should("be.visible");
  });

  it("Trainer kann zwischen Tabs navigieren", () => {
    login(TRAINER);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verein]").click();
    cy.get("[data-cy=tab-verein]").should("have.attr", "aria-current", "page");
    cy.get("[data-cy=tab-gruppe]").click();
    cy.get("[data-cy=tab-gruppe]").should("have.attr", "aria-current", "page");
  });
});

// ─── US-12: Beiträge erstellen ────────────────────────────────────────────────

describe("US-12: Beiträge erstellen", () => {
  const VERBAND_TITLE = T("Cypress US12 Verband");
  const VEREIN_TITLE = T("Cypress US12 Verein");

  after(() => {
    login(TRAINER);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verband]").click();
    deletePostByTitle(VERBAND_TITLE);
    cy.get("[data-cy=tab-verein]").click();
    deletePostByTitle(VEREIN_TITLE);
  });

  it("Trainer erstellt einen Beitrag im Verband-Tab", () => {
    login(TRAINER);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verband]").click();
    cy.get("[data-cy=create-post-btn]").click();
    cy.get("[data-cy=post-title-input]").type(VERBAND_TITLE);
    cy.get("[data-cy=post-text-input]").type("Erstellt von Cypress");
    cy.get("[data-cy=modal-submit]").click();
    cy.contains("[data-cy=post] h2", VERBAND_TITLE).should("be.visible");
  });

  it("Elternteil erstellt einen Beitrag im Verein-Tab", () => {
    login(PARENT);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verein]").click();
    cy.get("[data-cy=create-post-btn]").click();
    cy.get("[data-cy=post-title-input]").type(VEREIN_TITLE);
    cy.get("[data-cy=post-text-input]").type("Elternteil Beitrag via Cypress");
    cy.get("[data-cy=modal-submit]").click();
    cy.contains("[data-cy=post] h2", VEREIN_TITLE).should("be.visible");
  });

  it("Fremde Beiträge haben kein Bearbeiten im Drei-Punkte-Menü", () => {
    login(PARENT);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verband]").click();
    // Den eigenen Verband-Post suchen und dessen Menü öffnen – kein post-edit erwartet
    cy.contains("[data-cy=post] h2", VERBAND_TITLE)
      .parents("[data-cy=post]")
      .find("[data-cy=post-menu-btn]")
      .click();
    cy.get("[data-cy=post-edit]").should("not.exist");
  });
});

// ─── US-13: Umfragen erstellen und abstimmen ──────────────────────────────────

describe("US-13: Umfragen erstellen und abstimmen", () => {
  const POLL_TITLE = T("Cypress US13 Umfrage");

  after(() => {
    login(TRAINER);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verband]").click();
    deletePostByTitle(POLL_TITLE);
  });

  it("Trainer erstellt einen Beitrag mit einer Umfrage", () => {
    login(TRAINER);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verband]").click();
    cy.get("[data-cy=create-post-btn]").click();
    cy.get("[data-cy=post-title-input]").type(POLL_TITLE);
    cy.get("[data-cy=post-text-input]").type("Bitte abstimmen");
    cy.get("[data-cy=add-poll-btn]").click();
    cy.get("[data-cy=poll-container-0]").should("be.visible");
    // First input in the container is the poll title
    cy.get("[data-cy=poll-container-0] input").first().type("Welche Option?");
    // Options are inside poll-options-0 div
    cy.get("[data-cy=poll-options-0] input").eq(0).type("Option A");
    cy.get("[data-cy=poll-options-0] input").eq(1).type("Option B");
    cy.get("[data-cy=modal-submit]").click();
    cy.contains("[data-cy=post] h2", POLL_TITLE).should("be.visible");
    cy.contains("Welche Option?").should("be.visible");
  });

  it("Elternteil stimmt für Option A ab und zieht die Stimme zurück", () => {
    login(PARENT);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verband]").click();
    cy.contains("[data-cy=post] h2", POLL_TITLE)
      .parents("[data-cy=post]")
      .find("input[type=checkbox]")
      .first()
      .as("optionA");
    cy.get("@optionA").check();
    cy.get("@optionA").should("be.checked");
    cy.get("@optionA").uncheck();
    cy.get("@optionA").should("not.be.checked");
  });
});

// ─── US-14: Eigene Beiträge löschen ──────────────────────────────────────────

describe("US-14: Eigene Beiträge löschen", () => {
  const DELETE_TITLE = T("Cypress US14 Löschen");
  const TRAINER_DELETE_TITLE = T("Cypress US14 Trainer löscht");

  before(() => {
    // Elternteil-Beitrag anlegen
    login(PARENT);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verein]").click();
    cy.get("[data-cy=create-post-btn]").click();
    cy.get("[data-cy=post-title-input]").type(DELETE_TITLE);
    cy.get("[data-cy=post-text-input]").type("Wird gleich gelöscht");
    cy.get("[data-cy=modal-submit]").click();
    cy.contains("[data-cy=post] h2", DELETE_TITLE).should("be.visible");

    // Weiterer Beitrag für Trainer-Lösch-Test
    cy.get("[data-cy=create-post-btn]").click();
    cy.get("[data-cy=post-title-input]").type(TRAINER_DELETE_TITLE);
    cy.get("[data-cy=post-text-input]").type("Wird vom Trainer gelöscht");
    cy.get("[data-cy=modal-submit]").click();
    cy.contains("[data-cy=post] h2", TRAINER_DELETE_TITLE).should("be.visible");
  });

  it("Abbrechen-Dialog schließt ohne zu löschen", () => {
    login(PARENT);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verein]").click();
    openPostMenu(DELETE_TITLE, "post-delete");
    cy.get("[data-cy=modal-cancel]").click();
    cy.contains("[data-cy=post] h2", DELETE_TITLE).should("be.visible");
  });

  it("Elternteil löscht eigenen Beitrag nach Bestätigung", () => {
    login(PARENT);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verein]").click();
    cy.contains("[data-cy=post] h2", DELETE_TITLE).should("be.visible");
    deletePostByTitle(DELETE_TITLE);
    cy.contains("[data-cy=post] h2", DELETE_TITLE).should("not.exist");
  });

  it("Trainer löscht fremden Beitrag", () => {
    login(TRAINER);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verein]").click();
    cy.contains("[data-cy=post] h2", TRAINER_DELETE_TITLE).should("be.visible");
    deletePostByTitle(TRAINER_DELETE_TITLE);
    cy.contains("[data-cy=post] h2", TRAINER_DELETE_TITLE).should("not.exist");
  });
});

// ─── US-15: Beiträge moderieren und melden ────────────────────────────────────

describe("US-15: Beiträge moderieren und melden", () => {
  const REPORT_TITLE = T("Cypress US15 Melden");
  const REPORT_REASON = "Cypress Testmeldung";

  before(() => {
    // Trainer creates the post
    login(TRAINER);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verein]").click();
    cy.get("[data-cy=create-post-btn]").click();
    cy.get("[data-cy=post-title-input]").type(REPORT_TITLE);
    cy.get("[data-cy=post-text-input]").type("Dieser Beitrag wird gemeldet");
    cy.get("[data-cy=modal-submit]").click();
    cy.contains("[data-cy=post] h2", REPORT_TITLE).should("be.visible");

    // Parent files the report so subsequent tests can run independently
    login(PARENT);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verein]").click();
    cy.contains("[data-cy=post] h2", REPORT_TITLE).should("be.visible");
    openPostMenu(REPORT_TITLE, "post-report");
    cy.get("[data-cy=report-reason-input]")
      .should("be.visible")
      .type(REPORT_REASON);
    cy.get("[data-cy=modal-submit]").click();
    cy.get("[data-cy=report-reason-input]").should("not.exist");
  });

  it("Elternteil meldet einen Beitrag mit Begründung", () => {
    login(PARENT);
    cy.visit("/schwarzes-brett");
    cy.get("[data-cy=tab-verein]").click();
    cy.contains("[data-cy=post] h2", REPORT_TITLE).should("be.visible");
    openPostMenu(REPORT_TITLE, "post-report");
    cy.get("[data-cy=report-reason-input]")
      .should("be.visible")
      .type(REPORT_REASON);
    cy.get("[data-cy=modal-submit]").click();
    cy.get("[data-cy=report-reason-input]").should("not.exist");
  });

  it("Trainer sieht gemeldeten Beitrag mit Begründung im Gemeldete-Tab", () => {
    login(TRAINER);
    cy.visit("/schwarzes-brett");
    cy.get('[data-cy="tab-gemeldete-beiträge"]').click();
    cy.contains("[data-cy=post] h2", REPORT_TITLE).should("be.visible");
    cy.contains(REPORT_REASON).should("be.visible");
  });

  it("Trainer löscht gemeldeten Beitrag endgültig", () => {
    login(TRAINER);
    cy.visit("/schwarzes-brett");
    cy.get('[data-cy="tab-gemeldete-beiträge"]').click();
    cy.contains("[data-cy=post] h2", REPORT_TITLE).should("be.visible");
    deletePostByTitle(REPORT_TITLE);
    cy.get("[data-cy=tab-verein]").click();
    cy.contains("[data-cy=post] h2", REPORT_TITLE).should("not.exist");
  });
});
