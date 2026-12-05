
const { test, expect } = require('@playwright/test');

// TC_001 – Valid login
test('TC_001 - Verify successful login', async ({ page }) => {

    // Step 1: Navigate to login page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    // Step 2: Enter username
    await page.getByPlaceholder('Username').fill('Admin');

    // Step 3: Enter password
    await page.getByPlaceholder('Password').fill('admin123');

    // Step 4: Click Login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 5: Verify dashboard URL
    await expect(page).toHaveURL(/dashboard/);

    // Step 6: Verify dashboard heading
    await expect(
        page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible();

});

// TC_002 – Invalid username
test('TC_002 - Login with invalid username', async ({ page }) => {

  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  );

  await page.getByPlaceholder('Username').fill('WrongUser');

  await page.getByPlaceholder('Password').fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(
    page.getByText('Invalid credentials')
  ).toBeVisible();

});

// TC_003 – Invalid password
test('TC_003 - Login with invalid password', async ({ page }) => {

    // Step 1: Open login page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    // Step 2: Enter valid username
    await page.getByPlaceholder('Username').fill('Admin');

    // Step 3: Enter invalid password
    await page.getByPlaceholder('Password').fill('WrongPassword123');

    // Step 4: Click Login
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 5: Verify error message
    await expect(
        page.getByText('Invalid credentials')
    ).toBeVisible();

});
// TC_004 – Both credentials invalid
test('TC_004 - Login with invalid username and password', async ({ page }) => {

    // Step 1: Open application
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    // Step 2: Enter invalid username
    await page.getByPlaceholder('Username').fill('WrongUser');

    // Step 3: Enter invalid password
    await page.getByPlaceholder('Password').fill('WrongPassword123');

    // Step 4: Click Login
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 5: Locate error message
    const errorMessage = page.getByText('Invalid credentials', {
        exact: true
    });

    // Step 6: Verify error message
    await expect(errorMessage).toBeVisible({
        timeout: 10000
    });

    // Step 7: Print diagnostic information
    console.log('Current URL:', page.url());

    console.log('Displayed error:', await errorMessage.innerText());

    // Step 8: Capture screenshot
    await page.screenshot({
        path: 'test-results/TC_004-error-message.png',
        fullPage: true
    });

});

// TC_005 – Empty username
test('TC_005 - Verify empty username validation', async ({ page }) => {

    // Step 1: Open login page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    // Step 2: Leave username empty

    // Step 3: Enter valid password
    await page.getByPlaceholder('Password').fill('admin123');

    // Step 4: Click Login
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 5: Locate required validation messages
    const requiredMessages = page.getByText('Required', {
        exact: true
    });

    // Step 6: Verify username required message
    await expect(requiredMessages).toHaveCount(1);

    console.log('TC_005: Empty username validation passed');

});

// TC_006 – Empty password

test('TC_006 - Verify empty password validation', async ({ page }) => {

    // Step 1: Open login page
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    // Step 2: Enter valid username
    await page.getByPlaceholder('Username').fill('Admin');

    // Step 3: Leave password empty

    // Step 4: Click Login
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 5: Locate required validation message
    const requiredMessages = page.getByText('Required', {
        exact: true
    });

    // Step 6: Verify only one required message
    await expect(requiredMessages).toHaveCount(1);

    console.log('TC_006: Empty password validation passed');

});

// TC_007	Both fields empty
test('TC_007 - Both fields empty', async ({ page }) => {

  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  );

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(
    page.getByText('Required', { exact: true })
  ).toHaveCount(2);

});




