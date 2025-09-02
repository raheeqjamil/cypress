describe("Verify sorting by Name (A to Z)", () => {
  it("Should sort products alphabetically from A to Z", () => {
    const base = "https://www.saucedemo.com/";

    // 1) Visit + Login
    cy.visit(base);
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    // تأكيد الوصول لصفحة المنتجات (precondition)
    cy.url().should("include", "/inventory.html");

    // 2) اختيار الفرز A->Z عبر القيمة (az)
    cy.get('[data-test="product_sort_container"]').select("az")
      .should("have.value", "az");

    // 3) قراءة الأسماء والتحقق من الترتيب A->Z (case-insensitive)
    const toNames = ($els) => [...$els].map(el => el.innerText.trim());
    const sortCaseInsensitive = (arr) =>
      [...arr].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));

    cy.get(".inventory_item_name").then(($names) => {
      const names = toNames($names);
      const sorted = sortCaseInsensitive(names);

      expect(names, "names are in A->Z order (case-insensitive)")
        .to.deep.equal(sorted);

      // (اختياري) أول عنصر
      expect(names[0]).to.eq("Sauce Labs Backpack");
    });

    // 4) (اختياري) ثبات الترتيب بعد إعادة التحميل
    cy.reload();
    cy.get('[data-test="product_sort_container"]').should("have.value", "az");
    cy.get(".inventory_item_name").then(($names) => {
      const names = toNames($names);
      const sorted = sortCaseInsensitive(names);
      expect(names).to.deep.equal(sorted);
    });

    // 5) (اختياري) ادخل لمنتج وارجع وتأكد من بقاء الترتيب
    cy.get(".inventory_item_name").first().click();
    cy.get('[data-test="back-to-products"]').click();
    cy.get('[data-test="product_sort_container"]').should("have.value", "az");
    cy.get(".inventory_item_name").then(($names) => {
      const names = toNames($names);
      const sorted = sortCaseInsensitive(names);
      expect(names).to.deep.equal(sorted);
    });
  });
});
