import { expect, test } from "@playwright/test";

test("R9, R11-R13: two players play to a win and start over", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Another person").check();
  await expect(page.getByRole("status")).toHaveText("X to move.");
  for (const [row, col] of [[1, 1], [2, 1], [1, 2], [2, 2], [1, 3]]) {
    await page.getByRole("button", { name: new RegExp(`^Row ${row}, column ${col}, empty$`) }).click();
  }
  await expect(page.getByRole("status")).toHaveText("X wins.");
  await page.getByRole("button", { name: "New game" }).click();
  await expect(page.getByRole("status")).toHaveText("X to move.");
});

test("R10: the computer answers a move", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Row 2, column 2, empty" }).click();
  await expect(page.getByRole("button", { name: /, O$/ })).toHaveCount(1);
});
