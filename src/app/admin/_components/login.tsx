'use client';

import { useState, type FormEvent } from 'react';
import { Alert, Anchor, Button, Center, Paper, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core';
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { auth } from '@/lib/firebase-client';

const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'The email or password is not correct.',
  'auth/user-disabled': 'This account has been disabled. Please contact an admin.',
  'auth/too-many-requests': 'Too many attempts. Please wait a few minutes and try again.',
  'auth/network-request-failed': 'Could not reach the server. Check your connection.',
};
const message = (err: unknown) => (err instanceof FirebaseError && MESSAGES[err.code]) || 'Something went wrong. Please try again.';

export function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setInfo('');
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setError(message(err));
    } finally {
      setBusy(false);
    }
  }

  async function reset() {
    if (!email.trim()) return setError('Enter your email first, then choose “Forgot password”.');
    setError('');
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch {
      // Same message either way, so the form doesn't reveal which emails have accounts
    }
    setInfo('If that email has an account, a reset link is on its way.');
  }

  return (
    <Center mih="100vh" bg="gray.0" p="md">
      <Paper withBorder shadow="sm" p="xl" w="100%" maw={400}>
        <form onSubmit={submit}>
          <Stack>
            <div>
              <img src="/images/logo.svg" alt="FHRM" width={131} height={34} />
              <Title order={2} size="h3" mt="md">
                Admin sign in
              </Title>
              <Text size="sm" c="dimmed">
                For FHRM staff only.
              </Text>
            </div>
            {error && <Alert color="red">{error}</Alert>}
            {info && <Alert color="blue">{info}</Alert>}
            <TextInput
              label="Email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.currentTarget.value)}
            />
            <PasswordInput
              label="Password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.currentTarget.value)}
            />
            <Button type="submit" loading={busy} fullWidth>
              Sign in
            </Button>
            <Anchor component="button" type="button" size="sm" onClick={reset} ta="center">
              Forgot password?
            </Anchor>
          </Stack>
        </form>
      </Paper>
    </Center>
  );
}
