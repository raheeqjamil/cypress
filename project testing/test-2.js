describe("Invalid Login Test", () => {
  it("Shows error and stays on login page with wrong password", () => {
    const base = "https://www.saucedemo.com/";

    cy.visit(base);
    // استخدام data-test لمواءمة بقية اختباراتك
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("wrong_pass");
    cy.get('[data-test="login-button"]').click();

    // تبقى على صفحة اللوجين ولا تنتقل للمخزون
    cy.url().should("eq", base);
    cy.url().should("not.include", "/inventory.html");

    // رسالة الخطأ: استخدم contains لمرونة أعلى
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Username and password do not match any user");

    // ما زال زرّ اللوجين ظاهر
    cy.get('[data-test="login-button"]').should("be.visible");
  });
});
