describe("Add multiple items and verify total price", () => {
  it("Should correctly calculate item total in checkout summary", () => {
    const base = "https://www.saucedemo.com/";
    const itemA = "Sauce Labs Backpack";
    const itemB = "Sauce Labs Bike Light";

    const addA = '[data-test="add-to-cart-sauce-labs-backpack"]';
    const addB = '[data-test="add-to-cart-sauce-labs-bike-light"]';

    const round2 = (n) => Math.round(n * 100) / 100;

    // 1) Visit + login
    cy.visit(base);
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
    cy.url().should("include", "/inventory.html");

    // 2) Add two known items
    cy.get(addA).click();
    cy.get(addB).click();
    cy.get(".shopping_cart_badge").should("have.text", "2");

    // 3) Go to cart
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");

    // تحقق من الأسماء
    cy.contains(".inventory_item_name", itemA).should("be.visible");
    cy.contains(".inventory_item_name", itemB).should("be.visible");

    // 4) Capture item prices FROM CART and compute expected total
    cy.get(".cart_item .inventory_item_price").then(($prices) => {
      const prices = [...$prices].map((el) =>
        parseFloat(el.innerText.replace("$", "").trim())
      );
      const expectedItemTotal = round2(prices.reduce((s, p) => s + p, 0));

      // 5) Checkout → fill info → go to Overview
      cy.get('[data-test="checkout"]').click();
      cy.url().should("include", "/checkout-step-one.html");
      cy.get('[data-test="firstName"]').type("Test");
      cy.get('[data-test="lastName"]').type("User");
      cy.get('[data-test="postalCode"]').type("12345");
      cy.get('[data-test="continue"]').click();
      cy.url().should("include", "/checkout-step-two.html");

      // الأسماء لسه موجودة وبنفس الأسعار
      cy.contains(".inventory_item_name", itemA).should("be.visible");
      cy.contains(".inventory_item_name", itemB).should("be.visible");

      // 6) Read Item total and compare
      cy.get(".summary_subtotal_label")
        .invoke("text")
        .then((txt) => {
          const displayedItemTotal = round2(parseFloat(txt.match(/[\d.]+/)[0]));
          expect(displayedItemTotal).to.eq(expectedItemTotal);
        });

      // 7) Verify tax is separate and total = item total + tax
      cy.get(".summary_tax_label")
        .invoke("text")
        .then((txt) => round2(parseFloat(txt.match(/[\d.]+/)[0])))
        .then((tax) => {
          expect(tax).to.be.greaterThan(0);
          cy.get(".summary_total_label")
            .invoke("text")
            .then((txt) => round2(parseFloat(txt.match(/[\d.]+/)[0])))
            .then((grandTotal) => {
              cy.get(".summary_subtotal_label")
                .invoke("text")
                .then((txt) => round2(parseFloat(txt.match(/[\d.]+/)[0])))
                .then((itemTotal) => {
                  expect(grandTotal).to.eq(round2(itemTotal + tax));
                });
            });
        });
    });
  });
});
