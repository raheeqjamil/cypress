describe("Remove item from cart", () => {
  const itemName = "Sauce Labs Backpack";
  const addBtn = '[data-test="add-to-cart-sauce-labs-backpack"]';
  const removeBtn = '[data-test="remove-sauce-labs-backpack"]';

  beforeEach(() => {
    // cy.login() لازم يوصلك /inventory.html
    cy.login();
    cy.url().should("include", "/inventory.html");

    // تأكد من حالة نظيفة: Reset App State
    cy.get("#react-burger-menu-btn").click();
    cy.get("#reset_sidebar_link").click();
    cy.get("#react-burger-cross-btn").click();

    cy.get(".shopping_cart_badge").should("not.exist");
  });

  it("Removes product from Cart page and updates UI/badge persistently", () => {
    // أضف المنتج
    cy.get(addBtn).click();
    cy.get(".shopping_cart_badge").should("have.text", "1");

    // افتح السلة وتأكد من وجود المنتج
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
    cy.contains(".inventory_item_name", itemName).should("be.visible");

    // إزالة من صفحة السلة
    cy.get(removeBtn).click();

    // التوقعات: اختفاء العنصر + اختفاء الشارة
    cy.contains(".inventory_item_name", itemName).should("not.exist");
    cy.get(".shopping_cart_badge").should("not.exist");

    // ثبات الحالة بعد إعادة التحميل
    cy.reload();
    cy.contains(".inventory_item_name", itemName).should("not.exist");
    cy.get(".shopping_cart_badge").should("not.exist");

    // رجوع للمخزون والتأكد أن الزر رجع "Add to cart"
    cy.get('[data-test="continue-shopping"]').click();
    cy.url().should("include", "/inventory.html");
    cy.get(addBtn).should("be.visible");
  });

  it("Removes product directly from Inventory page", () => {
    cy.get(addBtn).click();
    cy.get(".shopping_cart_badge").should("have.text", "1");

    // إزالة من صفحة المخزون
    cy.get(removeBtn).click();

    // الشارة تختفي والزر يرجع للإضافة
    cy.get(".shopping_cart_badge").should("not.exist");
    cy.get(addBtn).should("be.visible");

    // تحقق إضافي: السلة فاضية
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
    cy.get(".cart_item").should("not.exist");
  });
});
