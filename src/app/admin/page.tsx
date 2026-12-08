'use client';

import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';

interface InboxMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const unreadCount = useMemo(() => messages.filter((message) => !message.read).length, [messages]);

  const loadMessages = useCallback(async () => {
    const response = await fetch('/api/admin/messages', { cache: 'no-store' });
    if (response.status === 401) {
      setAuthenticated(false);
      setMessages([]);
      setStatus('');
      return;
    }
    const result = (await response.json()) as { messages?: InboxMessage[]; error?: string };
    if (!response.ok) throw new Error(result.error || 'Messages could not be loaded.');
    setAuthenticated(true);
    setMessages(result.messages ?? []);
    setStatus('');
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/messages', { cache: 'no-store' })
      .then(async (response) => {
        if (!active) return;
        if (response.status === 401) {
          setAuthenticated(false);
          return;
        }
        const result = (await response.json()) as { messages?: InboxMessage[]; error?: string };
        if (!response.ok) throw new Error(result.error || 'Messages could not be loaded.');
        setAuthenticated(true);
        setMessages(result.messages ?? []);
      })
      .catch((error: unknown) => {
        if (active) {
          setAuthenticated(false);
          setStatus(error instanceof Error ? error.message : 'Messages could not be loaded.');
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setStatus('');
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || 'Sign in failed.');
      setPassword('');
      await loadMessages();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Sign in failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' });
    setAuthenticated(false);
    setMessages([]);
    setStatus('');
  };

  const handleReadToggle = async (message: InboxMessage) => {
    setBusyId(message.id);
    setStatus('');
    try {
      const response = await fetch(`/api/admin/messages/${encodeURIComponent(message.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: !message.read }),
      });
      const result = (await response.json()) as { message?: InboxMessage; error?: string };
      if (!response.ok || !result.message) throw new Error(result.error || 'Message could not be updated.');
      setMessages((current) => current.map((item) => (item.id === message.id ? result.message! : item)));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Message could not be updated.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (message: InboxMessage) => {
    if (!window.confirm(`Delete the message from ${message.name}?`)) return;
    setBusyId(message.id);
    setStatus('');
    try {
      const response = await fetch(`/api/admin/messages/${encodeURIComponent(message.id)}`, { method: 'DELETE' });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || 'Message could not be deleted.');
      setMessages((current) => current.filter((item) => item.id !== message.id));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Message could not be deleted.');
    } finally {
      setBusyId(null);
    }
  };

  const downloadMessages = () => {
    const blob = new Blob([`${JSON.stringify(messages, null, 2)}\n`], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `portfolio-messages-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading || authenticated === null) {
    return (
      <main className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface grid place-items-center p-6">
        <p className="font-body text-body-md">Loading inbox…</p>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface grid place-items-center p-5">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container p-6 md:p-8 shadow-xl flex flex-col gap-5"
        >
          <div>
            <p className="font-label text-label-md uppercase tracking-widest text-light-primary dark:text-dark-primary">Admin</p>
            <h1 className="font-headline text-headline-md mt-2">Hire Me Inbox</h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
              Sign in to view portfolio contact messages.
            </p>
          </div>
          <label className="flex flex-col gap-2">
            <span className="font-body text-label-lg">Admin password</span>
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface px-4 py-3 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
            />
          </label>
          {status && <p role="alert" className="font-body text-body-md text-error">{status}</p>}
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-5 py-3 font-body text-label-lg font-semibold disabled:opacity-60"
          >
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <div className="max-w-5xl mx-auto px-5 py-8 md:py-12 flex flex-col gap-7">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-label text-label-md uppercase tracking-widest text-light-primary dark:text-dark-primary">Admin</p>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg mt-1">Hire Me Inbox</h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
              {messages.length} {messages.length === 1 ? 'message' : 'messages'} · {unreadCount} unread
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={downloadMessages}
              disabled={messages.length === 0}
              className="rounded border border-light-outline-variant dark:border-dark-outline-variant px-4 py-2.5 font-body text-label-lg hover:border-light-primary dark:hover:border-dark-primary disabled:opacity-50"
            >
              Export JSON
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded border border-light-outline-variant dark:border-dark-outline-variant px-4 py-2.5 font-body text-label-lg hover:border-light-primary dark:hover:border-dark-primary"
            >
              Sign out
            </button>
          </div>
        </header>

        {status && <p role="alert" className="rounded-lg border border-error/40 bg-error/10 p-4 font-body text-body-md text-error">{status}</p>}

        {messages.length === 0 ? (
          <section className="rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container p-8 text-center">
            <h2 className="font-headline text-title-lg">No messages yet</h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
              New submissions from the contact form will appear here.
            </p>
          </section>
        ) : (
          <section aria-label="Contact messages" className="flex flex-col gap-4">
            {messages.map((message) => (
              <article
                key={message.id}
                className={`rounded-xl border bg-light-surface-container dark:bg-dark-surface-container p-5 md:p-6 ${message.read ? 'border-light-outline-variant dark:border-dark-outline-variant' : 'border-light-primary/60 dark:border-dark-primary/60'}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-headline text-title-lg">{message.name}</h2>
                      {!message.read && <span className="rounded-full bg-light-primary-container dark:bg-dark-primary-container px-2.5 py-1 font-label text-label-md">New</span>}
                    </div>
                    <a href={`mailto:${message.email}`} className="font-body text-body-md text-light-primary dark:text-dark-primary hover:underline">
                      {message.email}
                    </a>
                  </div>
                  <time dateTime={message.createdAt} className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {new Date(message.createdAt).toLocaleString()}
                  </time>
                </div>
                <p className="mt-5 whitespace-pre-wrap break-words font-body text-body-md leading-relaxed">{message.message}</p>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-light-outline-variant dark:border-dark-outline-variant pt-4">
                  <a
                    href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: Portfolio enquiry from ${message.name}`)}`}
                    className="rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-4 py-2 font-body text-label-lg font-semibold"
                  >
                    Reply by email
                  </a>
                  <button
                    type="button"
                    disabled={busyId === message.id}
                    onClick={() => handleReadToggle(message)}
                    className="rounded border border-light-outline-variant dark:border-dark-outline-variant px-4 py-2 font-body text-label-lg disabled:opacity-50"
                  >
                    Mark as {message.read ? 'unread' : 'read'}
                  </button>
                  <button
                    type="button"
                    disabled={busyId === message.id}
                    onClick={() => handleDelete(message)}
                    className="rounded border border-error/50 px-4 py-2 font-body text-label-lg text-error disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
