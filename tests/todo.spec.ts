import { expect, test, type Page } from '@playwright/test';

async function addTodo(page: Page, title: string) {
  await page.getByRole('textbox', { name: 'New todo' }).fill(title);
  await page.getByRole('button', { name: 'Add todo' }).click();
}

test('Todos survive reload and stay independent', async ({ page }) => {
  await page.goto('/');
  await addTodo(page, 'Before reload');
  await page.getByText('Before reload', { exact: true }).click();
  const original = page.getByRole('checkbox', { name: 'Before reload' });
  await expect(original).toBeChecked();

  await page.reload();
  await expect(original).toBeChecked();
  await addTodo(page, 'After reload');

  const added = page.getByRole('checkbox', { name: 'After reload' });
  await expect(added).not.toBeChecked();
  await page.getByText('After reload', { exact: true }).click();
  await expect(added).toBeChecked();
  await expect(original).toBeChecked();

  await page.getByRole('button', { name: 'Remove After reload' }).click();
  await expect(added).toHaveCount(0);
  await expect(original).toBeChecked();
});

test('Two tabs stay in sync, add, edit and removal', async ({ page, context }) => {
  const otherTab = await context.newPage();
  await Promise.all([page.goto('/'), otherTab.goto('/')]);
  await expect(otherTab.getByRole('textbox', { name: 'New todo' })).toBeEnabled();

  await addTodo(page, 'Review the build');
  await expect(otherTab.getByRole('checkbox', { name: 'Review the build' })).toBeVisible();

  await otherTab.getByRole('button', { name: 'Edit Review the build' }).click();
  await expect(page.getByRole('textbox', { name: 'Edit todo' })).toHaveValue('Review the build');
  await expect(page.getByRole('button', { name: 'Add todo' })).toBeDisabled();
  await otherTab.getByRole('textbox', { name: 'Edit todo' }).fill('Review both builds');
  await otherTab.getByRole('button', { name: 'Save todo' }).click();
  await expect(page.getByRole('checkbox', { name: 'Review both builds' })).toBeVisible();

  await page.getByText('Review both builds', { exact: true }).click();
  await expect(otherTab.getByRole('checkbox', { name: 'Review both builds' })).toBeChecked();

  await otherTab.getByRole('button', { name: 'Remove Review both builds' }).click();
  await expect(page.getByText('No todos yet')).toBeVisible();
});

test('the federated forms reject whitespace-only titles and trim valid titles', async ({
  page,
}) => {
  await page.goto('/');
  await addTodo(page, '   ');
  await expect(page.getByText('No todos yet')).toBeVisible();

  await addTodo(page, '  Ship the forms  ');
  await expect(page.getByRole('listitem')).toHaveCount(1);
  await page.getByRole('button', { name: 'Edit Ship the forms', exact: true }).click();
  const editInput = page.getByRole('textbox', { name: 'Edit todo' });
  await expect(editInput).toHaveValue('Ship the forms');

  const save = page.getByRole('button', { name: 'Save todo' });
  await editInput.fill('   ');
  await save.click();
  await expect(editInput).toHaveValue('   ');

  await editInput.fill('  Ship the app  ');
  await save.click();
  await expect(page.getByRole('checkbox', { name: 'Ship the app', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Edit Ship the app', exact: true }).click();
  await expect(editInput).toHaveValue('Ship the app');
});
