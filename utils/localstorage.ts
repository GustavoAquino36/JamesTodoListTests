import { Page } from '@playwright/test';

type Todo = {
  title: string;
  completed: boolean;
};

export async function getTodosFromStorage(page: Page): Promise<Todo[]> {
  return await page.evaluate(() => {
    const data = localStorage.getItem('todos-angularjs');

    if (!data) return [];

    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  });
}