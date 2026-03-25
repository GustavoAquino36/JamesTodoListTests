import { Page, Locator } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly input: Locator;
  readonly todoItems: Locator;
  readonly clearCompleted: Locator;

  constructor(page: Page) {
    this.page = page;
    this.input = page.locator('.new-todo');
    this.todoItems = page.locator('.todo-list li');
    this.clearCompleted = page.locator('.clear-completed');
  }

  async goto() {
    await this.page.goto('https://todolist.james.am/#/');
  }

  async addTodo(text: string) {
    await this.input.fill(text);
    await this.input.press('Enter');
  }

  async completeTodo(index: number) {
    await this.todoItems.nth(index).locator('.toggle').check();
  }

  async deleteTodo(index: number) {
    await this.todoItems.nth(index).hover();
    await this.todoItems.nth(index).locator('.destroy').click();
  }

  async getTodoTexts() {
  const texts = await this.todoItems.allTextContents();
  return texts.map(t => t.trim());  }
}