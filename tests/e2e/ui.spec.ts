import { test, expect } from '@playwright/test';
import { TodoPage } from '../../pages/todoPage';

test('E2E Test', async ({ page }) => {
  const todo = new TodoPage(page);

  const tarefa = "Estudar QA"

  await todo.goto();
  await todo.addTodo(tarefa);


  let items = await todo.getTodoTexts();
  expect(items).toContain(tarefa);

  await todo.completeTodo(0);

  await todo.deleteTodo(0);

});

test('should not create a todo when input is a whitespace', async ({ page }) => {
  const todo = new TodoPage(page);

  await todo.goto();

  // tenta criar vazio
  await todo.input.fill(' ');
  await todo.input.press('Enter');

  // valida que nada foi criado
  let items = await todo.getTodoTexts();
  await expect(items).toHaveLength(0);
});