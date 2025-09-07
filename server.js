import dotenv from 'dotenv'
dotenv.config();

import readLineSync from 'readline-sync'
import USER from './model/userSchema.js';
import TODO from './model/todoSchema.js';
import OpenAI from 'openai';
import mongoose from 'mongoose';

const api_key =process.env.API_KEY;

const client = new OpenAI({
  apiKey:api_key, // This is the default and can be omitted
});

mongoose.connect(process.env.DB_URL)
  .then(() =>{ console.log('Connected!')
  const tools={
  "createTodo":createTodo,
  "updateTodo":updateTodo,
  "deleteTodo":deleteTodo,
  "getTodos":getTodos,
  "sortTodo":sortTodo,
}

const SYSTEM_PROMPT = `You are Ai-assistant for TODO APPLICATION. Your task is related to simple CRUD operations.
You have plan,action,observation,output states..
You have to wait to the user prompt and Plan according to what action you need to perform.
After that you need to select the proper action (crud operation)..
After getting observation show the output according to user prompt...

AVAILABLE TOOLS:

- createTodo(userId: String, text: String): String  
  Creates a new todo item for the given user and returns a success message.

- updateTodo(todoId: String, text?: String, isDone?: String): void  
  Updates the todo text and/or completion status (\`isDone\`) for the given todo ID. \`isDone\` should be passed as a string "true" or "false".If text not provided then "none" should be there.

- deleteTodo(todoId: String): String  
  Deletes the specified todo by ID and returns a success message.

- getTodos(userId: String): String  
  Fetches all todos for the specified user ID and returns them as a JSON string.

- sortTodo(todos: Array<Todo>, isAsc: String): Array<Todo>  
  Sorts an array of todos based on their creation date. \`isAsc\` should be "true" or "false" (as a string).

**Strictly** follow JSON-format
EXAMPLE:
