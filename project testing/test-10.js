describe("Logout functionality", () => {
  it("Should logout successfully and redirect to login page", () => {
    const base = "https://www.saucedemo.com/";

    // 1) Visit login page + login
    cy.visit(base);
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    // تأكيد إننا على صفحة المنتجات (precondition محقق)
    cy.url().should("include", "/inventory.html");

    // 2) Open side menu (☰) ثم Logout
    cy.get("#react-burger-menu-btn").click();
    cy.get("#logout_sidebar_link").should("be.visible").click();

    // 3) Expected: رجعنا لصفحة اللوجين
    cy.url().should("eq", base);
    cy.get('[data-test="username"]').should("be.visible");
    cy.get('[data-test="password"]').should("be.visible");
    cy.get('[data-test="login-button"]').should("be.visible");

    // لا يوجد محتوى للـ inventory ولا كاونتر للكارت
    cy.get(".inventory_list").should("not.exist");
    cy.get(".shopping_cart_badge").should("not.exist");

    // 4) (Hard check) تجربة فتح صفحة محمية مباشرة
    cy.visit(`${base}inventory.html`);
    cy.url().should("eq", base);
    cy.get('[data-test="login-button"]').should("be.visible");

    // 5) (Hard check) تجربة الرجوع Back
    cy.go("back");
    cy.url().should("eq", base);
    cy.get('[data-test="login-button"]').should("be.visible");
  });
});
