import { test as baseTest } from "@playwright/test";
import { PoweredByPage } from "./pages/PoweredByPage";
import { HeaderPage } from "./pages/HeaderPage";

export const test = baseTest.extend<{
    poweredByPage: PoweredByPage;
    headerPage: HeaderPage;
}>({
    poweredByPage: async ({ page }, use) => {
        await use(new PoweredByPage(page));
    },

    headerPage: async ({ page }, use) => {
        await use(new HeaderPage(page));
    },
}); 