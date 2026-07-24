import USER from '../model/userSchema.js';
import TODO from '../model/todoSchema.js';
import mongoose from 'mongoose';

// Helper function to resolve user string (name, email, or ObjectId) to a valid ObjectId
export async function resolveUserId(userIdentifier) {
  if (!userIdentifier) return null;

  // Check if it's already a valid 24-hex ObjectId string
  if (mongoose.Types.ObjectId.isValid(userIdentifier) && String(new mongoose.Types.ObjectId(userIdentifier)) === String(userIdentifier)) {
    return userIdentifier;
  }

  // Find existing user by name or email
  let user = await USER.findOne({
    $or: [{ name: userIdentifier }, { email: userIdentifier }]
  });

  // Automatically create a user record if it doesn't exist
  if (!user) {
    user = await USER.create({ name: userIdentifier });
  }

  return user._id;
}

// Tool Implementations
export async function createTodo(userId, text) {
  const resolvedId = await resolveUserId(userId);
  const todo = await TODO.create({ userId: resolvedId, todo: text });
  return `Todo created successfully with ID: ${todo._id} for user: ${userId}`;
}

export async function updateTodo(todoId, text, isDone) {
  const updateData = {};
  if (text && text !== 'none') updateData.todo = text;
  if (isDone !== undefined && isDone !== 'none') {
    updateData.isDone = (isDone === 'true' || isDone === true);
  }
  await TODO.findByIdAndUpdate(todoId, updateData);
  return `Todo updated successfully for ID: ${todoId}`;
}

export async function deleteTodo(todoId) {
  await TODO.findByIdAndDelete(todoId);
  return `Todo deleted successfully for ID: ${todoId}`;
}

export async function getTodos(userId) {
  let resolvedId = userId;
  if (!mongoose.Types.ObjectId.isValid(userId) || String(new mongoose.Types.ObjectId(userId)) !== String(userId)) {
    const user = await USER.findOne({
      $or: [{ name: userId }, { email: userId }]
    });
    if (!user) return JSON.stringify([]);
    resolvedId = user._id;
  }
  const todos = await TODO.find({ userId: resolvedId });
  return JSON.stringify(todos);
}

export function sortTodo(todos, isAsc) {
  const asc = (isAsc === 'true' || isAsc === true);
  const sorted = [...todos].sort((a, b) => {
    const dateA = new Date(a.createdAt);
    const dateB = new Date(b.createdAt);
    return asc ? dateA - dateB : dateB - dateA;
  });
  return sorted;
}

export const tools = {
  createTodo,
  updateTodo,
  deleteTodo,
  getTodos,
  sortTodo,
};
