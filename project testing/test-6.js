describe("Checkout flow with valid info", () => {
  it("Completes checkout and shows thank-you page", () => {
    const base = "https://www.saucedemo.com/";

    // لو عندك cy.login() بيوديك على /inventory.html استخدمه، وإلا بدّله بخطوات الدخول
    cy.login();
    cy.url().should("include", "/inventory.html");

    // أضف منتج معروف بالـ data-test (أكثر ثباتًا من contains("Add to cart"))
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get(".shopping_cart_badge").should("have.text", "1");

    // افتح السلة وتحقق من المنتج
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
    cy.get(".cart_item").should("have.length.at.least", 1);
    cy.contains(".inventory_item_name", "Sauce Labs Backpack").should("be.visible");

    // Checkout → Your Information
    cy.get('[data-test="checkout"]').click();
    cy.url().should("include", "/checkout-step-one.html");
    cy.get('[data-test="firstName"]').type("John");
    cy.get('[data-test="lastName"]').type("Doe");
    cy.get('[data-test="postalCode"]').type("12345");
    cy.get('[data-test="continue"]').click();

    // Overview page
    cy.url().should("include", "/checkout-step-two.html");
    cy.get(".cart_list").within(() => {
      cy.contains(".inventory_item_name", "Sauce Labs Backpack").should("be.visible");
    });

    // Finish → صفحة الإكمال
    cy.get('[data-test="finish"]').click();
    cy.url().should("include", "/checkout-complete.html");
    cy.get('[data-test="complete-header"]').should("have.text", "Thank you for your order!");
    cy.get('[data-test="back-to-products"]').should("be.visible");
    cy.get(".shopping_cart_badge").should("not.exist");    // السلة فاضية بعد الإكمال
    cy.get('[data-test="error"]').should("not.exist");      // ما في رسائل خطأ

    // Back Home → رجوع للمخزون وباقي مسجّل الدخول
    cy.get('[data-test="back-to-products"]').click();
    cy.url().should("include", "/inventory.html");
    cy.get('[data-test="product_sort_container"]').should("be.visible");
    cy.get(".shopping_cart_badge").should("not.exist");
  });
});
