import readLineSync from 'readline-sync';
import Groq from 'groq-sdk';
import { tools } from '../controllers/todoController.js';

const SYSTEM_PROMPT = `You are an AI-assistant for a TODO APPLICATION. Your task is related to simple CRUD operations.
You operate in plan, action, observation, output states.

AVAILABLE TOOLS:
- createTodo(userId: String, text: String): String  
  Creates a new todo item for the given user (userId can be username or ID) and returns a success message.
- updateTodo(todoId: String, text?: String, isDone?: String): void  
  Updates todo text and/or completion status (isDone: "true" or "false"). If text is unchanged, pass "none".
- deleteTodo(todoId: String): String  
  Deletes the specified todo by ID.
- getTodos(userId: String): String  
  Fetches all todos for the specified user ID/username as a JSON string.
- sortTodo(todos: Array<Todo>, isAsc: String): Array<Todo>  
  Sorts an array of todos based on creation date (isAsc: "true" or "false").

Output Format Rules:
- Output MUST be valid JSON string only.
- States can be:
  1. Plan: {"type": "plan", "plan": "..."}
  2. Action: {"type": "action", "function": "functionName", "input": {...}}
  3. Output: {"type": "output", "output": "..."}
`;

export async function startAgent() {
  const groqApiKey = process.env.GROQ_API_KEY || process.env.API_KEY;
  const client = new Groq({
    apiKey: groqApiKey
  });

  const messages = [{ role: 'system', content: SYSTEM_PROMPT }];

  while (true) {
    const userQuery = readLineSync.question('\nUser: ');
    if (!userQuery || userQuery.toLowerCase() === 'exit') {
      console.log('Exiting Todo AI application.');
      process.exit(0);
    }

    messages.push({ role: 'user', content: userQuery });

    while (true) {
      try {
        const response = await client.chat.completions.create({
          model: 'llama-3.3-70b-versatile',
          messages: messages,
          response_format: { type: 'json_object' },
        });

        const result = response.choices[0].message.content;
        messages.push({ role: 'assistant', content: result });

        let parsed;
        try {
          parsed = JSON.parse(result);
        } catch (e) {
          console.log('AI Response:', result);
          break;
        }

        if (parsed.type === 'plan') {
          console.log(`[Plan]: ${parsed.plan}`);
        } else if (parsed.type === 'output') {
          console.log(`[AI]: ${parsed.output}`);
          break;
        } else if (parsed.type === 'action') {
          const fn = tools[parsed.function];
          if (fn) {
            const args = parsed.input || {};
            const observation = await fn(...Object.values(args));
            console.log(`[Observation]: ${typeof observation === 'string' ? observation : JSON.stringify(observation)}`);
            messages.push({
              role: 'user',
              content: JSON.stringify({ type: 'observation', observation })
            });
          } else {
            console.log(`Unknown function: ${parsed.function}`);
            break;
          }
        }
      } catch (err) {
        console.error('Error during AI execution:', err.message);
        break;
      }
    }
  }
}
