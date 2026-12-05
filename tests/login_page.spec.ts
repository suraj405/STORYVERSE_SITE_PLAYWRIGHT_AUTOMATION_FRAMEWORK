import {test,expect} from '@playwright/test';


test('Verify login page' , async({page}) => {
        await page.goto("https://storyverse-kjjf.onrender.com/");
        
        await expect(
        page.getByRole('button', { name: /login/i })
    ).toBeVisible();
});
