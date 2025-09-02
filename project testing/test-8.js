describe("Verify sorting by Price (Low–High)", () => {
  it("Should sort products from lowest price to highest price", () => {
    const base = "https://www.saucedemo.com/";

    // 1) Visit + Login
    cy.visit(base);
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    // تأكيد الوصول لصفحة المنتجات
    cy.url().should("include", "/inventory.html");

    // 2) اختيار الفرز Low→High عبر القيمة (lohi)
    cy.get('[data-test="product_sort_container"]')
      .select("lohi")
      .should("have.value", "lohi");

    // 3) قراءة الأسعار والتحقق من الترتيب التصاعدي
    cy.get(".inventory_item_price").then(($prices) => {
      const prices = [...$prices].map((el) =>
        parseFloat(el.innerText.replace("$", "").trim())
      );
      const sorted = [...prices].sort((a, b) => a - b);

      // الترتيب Low->High
      expect(prices, "prices are in low->high order").to.deep.equal(sorted);

      // أوّل عنصر هو الأدنى
      const min = Math.min(...prices);
      expect(prices[0], "first item has the lowest price").to.equal(min);

      // (اختياري) عادةً يكون الأدنى 7.99 للـ Onesie:
      // expect(prices[0]).to.equal(7.99);
    });

    // 4) (اختياري) ثبات الترتيب بعد إعادة التحميل إن بقيت القيمة "lohi"
    cy.reload();
    cy.get('[data-test="product_sort_container"]').then(($sel) => {
      if ($sel.val() === "lohi") {
        cy.get(".inventory_item_price").then(($prices) => {
          const prices = [...$prices].map((el) =>
            parseFloat(el.innerText.replace("$", "").trim())
          );
          const sorted = [...prices].sort((a, b) => a - b);
          expect(prices).to.deep.equal(sorted);
        });
      }
    });
  });
});
