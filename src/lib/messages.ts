import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  read: boolean;
}

const messagesFile = path.join(process.cwd(), 'data', 'messages.json');
let pendingWrite: Promise<void> = Promise.resolve();

async function readFileMessages(): Promise<ContactMessage[]> {
  try {
    const content = await readFile(messagesFile, 'utf8');
    const messages: unknown = JSON.parse(content);
    if (!Array.isArray(messages)) throw new Error('The messages JSON file must contain an array.');
    return messages as ContactMessage[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
}

async function writeFileMessages(messages: ContactMessage[]): Promise<void> {
  await mkdir(path.dirname(messagesFile), { recursive: true });
  const temporaryFile = `${messagesFile}.tmp`;
  await writeFile(temporaryFile, `${JSON.stringify(messages, null, 2)}\n`, 'utf8');
  await rename(temporaryFile, messagesFile);
}

async function serializeWrite<T>(action: () => Promise<T>): Promise<T> {
  const previous = pendingWrite;
  let release: () => void = () => {};
  pendingWrite = new Promise<void>((resolve) => {
    release = resolve;
  });
  await previous;
  try {
    return await action();
  } finally {
    release();
  }
}

export async function listMessages(): Promise<ContactMessage[]> {
  return readFileMessages();
}

export async function createMessage(input: Pick<ContactMessage, 'name' | 'email' | 'message'>): Promise<ContactMessage> {
  return serializeWrite(async () => {
    const messages = await readFileMessages();
    const message: ContactMessage = {
      ...input,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      read: false,
    };
    await writeFileMessages([message, ...messages]);
    return message;
  });
}

export async function setMessageRead(id: string, read: boolean): Promise<ContactMessage | null> {
  return serializeWrite(async () => {
    const messages = await readFileMessages();
    const message = messages.find((item) => item.id === id);
    if (!message) return null;
    message.read = read;
    await writeFileMessages(messages);
    return message;
  });
}

export async function deleteMessage(id: string): Promise<boolean> {
  return serializeWrite(async () => {
    const messages = await readFileMessages();
    const remaining = messages.filter((item) => item.id !== id);
    if (remaining.length === messages.length) return false;
    await writeFileMessages(remaining);
    return true;
  });
}
