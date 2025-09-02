describe("Checkout with blank required field", () => {
  it("Should show error when First Name is left blank", () => {
    const base = "https://www.saucedemo.com/";

    // 1) Visit + Login
    cy.visit(base);
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("include", "/inventory.html");

    // 2) Add a product (ثابت بالـ data-test)
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get(".shopping_cart_badge").should("have.text", "1");

    // 3) Open cart
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");

    // 4) Checkout → Your Information
    cy.get('[data-test="checkout"]').click();
    cy.url().should("include", "/checkout-step-one.html");

    // 5) اترك First Name فاضي وعبّي الباقي
    cy.get('[data-test="lastName"]').type("Test");
    cy.get('[data-test="postalCode"]').type("12345");

    // 6) Continue
    cy.get('[data-test="continue"]').click();

    // 7) التحقق من النتائج المتوقعة
    cy.url().should("include", "/checkout-step-one.html");          // بقيت في نفس الصفحة
    cy.url().should("not.include", "/checkout-step-two.html");      // ما انتقلت للـ Overview
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("have.text", "Error: First Name is required");            // رسالة دقيقة
    cy.focused().should("have.attr", "data-test", "firstName");     // الفوكس على الحقل الغلط
  });
});
