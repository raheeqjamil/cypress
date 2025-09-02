describe("Add item to cart and verify count", () => {
  it("Should show badge = 1 and persist after refresh/navigation", () => {
    const base = "https://www.saucedemo.com/";

    // 1) Visit + Login
    cy.visit(base);
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("include", "/inventory.html");

    // (موصى به) ضمان حالة نظيفة
    cy.get("#react-burger-menu-btn").click();
    cy.get("#reset_sidebar_link").click();
    cy.get("#react-burger-cross-btn").click();
    cy.get(".shopping_cart_badge").should("not.exist");

    // 2) أضف منتج واحد معروف (ثابت)
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // 3) تحقق من الشارة والزر
    cy.get(".shopping_cart_badge").should("have.text", "1");
    cy.get('[data-test="remove-sauce-labs-backpack"]').should("be.visible");

    // (اختياري) افتح السلة وتحقق أن فيها عنصر واحد
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
    cy.get(".cart_item").should("have.length", 1);
    cy.contains(".inventory_item_name", "Sauce Labs Backpack").should("be.visible");

    // 4) ثبات العدّ بعد التحديث والتنقّل
    cy.reload();
    cy.get(".cart_item").should("have.length", 1);
    cy.get(".shopping_cart_badge").should("have.text", "1");

    cy.get('[data-test="continue-shopping"]').click();
    cy.url().should("include", "/inventory.html");
    cy.get(".shopping_cart_badge").should("have.text", "1");
  });
});
