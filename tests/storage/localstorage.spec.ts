import { test, expect } from '@playwright/test';
import { TodoPage } from '../../pages/todoPage';
import { getTodosFromStorage } from '../../utils/localstorage';

test('should persist in localStorage after creation', async ({ page }) => {
  const todo = new TodoPage(page);
  const tarefa = 'Estudar QA';

  await todo.goto();
  await todo.addTodo(tarefa);
  await expect(todo.todoItems).toHaveCount(1);

  const todos = await getTodosFromStorage(page);
  console.log('STORAGE:', todos);
  expect(todos[0].title).toContain(tarefa);
});

test('should mark a todo as completed in localStorage', async ({ page }) => {
  const todo = new TodoPage(page);
  const tarefa = 'Estudar QA';

  await todo.goto();
  await todo.addTodo(tarefa);
  await expect(todo.todoItems).toHaveCount(1);

  await todo.completeTodo(0);
  const todos = await getTodosFromStorage(page);

  expect(todos.length).toBeGreaterThan(0);
  const item = todos.find(t => t.title === tarefa);

  expect(item).toBeTruthy();
  expect(item?.completed).toBe(true);
});