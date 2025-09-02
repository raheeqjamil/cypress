describe("Login with valid credentials", () => {
  it("Redirects to inventory and shows product grid", () => {
    const base = "https://www.saucedemo.com/";

    cy.visit(base);
    // استخدام data-test يعطي ثبات أعلى (ممكن تبقي على #user-name/#password لو حابب)
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    // URL يحتوي على inventory
    cy.url().should("include", "/inventory.html");

    // شبكة المنتجات وعناصر الهيدر/السلة ظاهرة
    cy.get(".inventory_list").should("be.visible");
    cy.get(".shopping_cart_link").should("be.visible");

    // لا توجد رسالة خطأ
    cy.get('[data-test="error"]').should("not.exist");
  });
});
