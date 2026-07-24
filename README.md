# AI-Powered Todo App

An AI-driven CLI task manager built with Node.js, Groq API (Llama 3.3 70B), and MongoDB.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Copy `.env.example` to `.env` and fill in your credentials:
   ```bash
   GROQ_API_KEY=your_groq_api_key
   DB_URL=your_mongodb_uri
   ```

3. **Start the application:**
   ```bash
   node server.js
   ```

## Example Prompts

Interact using natural language commands:
- `"Create a todo for user user123 to buy groceries"`
- `"Get all todos for user user123"`
- `"Mark todo <TODO_ID> as completed"`
- `"Delete todo <TODO_ID>"`
- `"exit(press enter on a empty input for exit)"`

## Project Structure
- `agent/` : AI prompt configuration & ReAct agent loop
- `controllers/` : CRUD tool implementations & user lookup logic
- `model/` : Mongoose User & Todo database schemas
- `server.js` : application entrypoint & MongoDB connection

bye