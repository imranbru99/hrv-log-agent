"use client";

import { useActionState } from "react";
import { toDateInput } from "@/lib/format";
import type { FormState } from "@/lib/types";
import { changePassword, updateProfile } from "@/server/account-actions";
import { savePost, saveUser } from "@/server/admin-actions";
import { login, register } from "@/server/auth-actions";
import { sendMessage } from "@/server/contact-actions";
import { saveBaseline, saveReading } from "@/server/log-actions";

const initial: FormState = { error: "" };

function Alert({ error }: { error: string }) {
  if (!error) return null;
  return (
    <p className="note-bad" role="alert">
      {error}
    </p>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <input type="hidden" name="next" value={next} />
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Checking the log…" : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" required minLength={2} maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Opening your log…" : "Open a log"}
      </button>
    </form>
  );
}

export function ContactForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={email} required />
      </label>
      <label>
        Subject
        <input name="subject" required minLength={3} maxLength={140} />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={12} maxLength={4000} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving the message…" : "Store this message"}
      </button>
    </form>
  );
}

type Person = { id: string; name: string; email: string };

export function BaselineForm({
  milliseconds,
  note,
  people,
  ownerId,
  returnBase,
}: {
  milliseconds?: number;
  note?: string;
  people: Person[] | null;
  ownerId?: string;
  returnBase: "desk" | "admin";
}) {
  const [state, action, pending] = useActionState(saveBaseline, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <input type="hidden" name="returnBase" value={returnBase} />
      {people ? (
        <label>
          Person
          <select name="ownerId" defaultValue={ownerId || people[0]?.id}>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {person.email}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label>
        Baseline in milliseconds
        <input
          name="milliseconds"
          type="number"
          inputMode="numeric"
          min={1}
          max={400}
          step={1}
          required
          defaultValue={milliseconds ?? ""}
        />
      </label>
      <label>
        Note about this baseline
        <textarea name="note" maxLength={300} defaultValue={note || ""} />
      </label>
      <p className="muted">Whole numbers from 1 to 400. Beat Gap does not choose a healthy range for you.</p>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save baseline"}
      </button>
    </form>
  );
}

export function ReadingForm({
  reading,
  people,
  ownerId,
  returnBase,
}: {
  reading?: { id: string; milliseconds: number; sourceLabel: string; recordedOn: Date; note: string };
  people: Person[] | null;
  ownerId?: string;
  returnBase: "desk" | "admin";
}) {
  const [state, action, pending] = useActionState(saveReading, initial);
  const day = reading ? toDateInput(reading.recordedOn) : toDateInput(new Date());
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <input type="hidden" name="returnBase" value={returnBase} />
      {reading ? <input type="hidden" name="id" value={reading.id} /> : null}
      {people ? (
        <label>
          Person
          <select name="ownerId" defaultValue={ownerId || people[0]?.id}>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {person.email}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label>
        HRV number in milliseconds
        <input
          name="milliseconds"
          type="number"
          inputMode="numeric"
          min={1}
          max={400}
          step={1}
          required
          defaultValue={reading?.milliseconds ?? ""}
        />
      </label>
      <label>
        Where you read the number
        <input
          name="sourceLabel"
          list="source-examples"
          required
          minLength={2}
          maxLength={80}
          defaultValue={reading?.sourceLabel || ""}
        />
      </label>
      <datalist id="source-examples">
        <option value="Watch face" />
        <option value="Chest strap screen" />
        <option value="Phone app I already opened" />
      </datalist>
      <p className="muted">Name the screen you looked at. Beat Gap does not connect to it.</p>
      <label>
        Day you read it
        <input name="recordedOn" type="date" required defaultValue={day} />
      </label>
      <label>
        Note
        <textarea name="note" maxLength={500} defaultValue={reading?.note || ""} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save reading"}
      </button>
    </form>
  );
}

export function ProfileForm({ name, phone, address }: { name: string; phone: string; address: string }) {
  const [state, action, pending] = useActionState(updateProfile, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required minLength={2} />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={phone} maxLength={40} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={address} maxLength={180} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Current password
        <input name="current" type="password" autoComplete="current-password" required />
      </label>
      <label>
        New password
        <input name="next" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}

export function UserForm({
  user,
  roles,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnGap: boolean;
  };
  roles: Array<{ id: string; name: string }>;
}) {
  const [state, action, pending] = useActionState(saveUser, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label>
        Name
        <input name="name" defaultValue={user?.name || ""} required minLength={2} />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={user?.email || ""} required />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={user?.phone || ""} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={user?.address || ""} />
      </label>
      <label>
        Role
        <select name="roleId" defaultValue={user?.roleId || roles[0]?.id}>
          {roles.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>
      </label>
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={user ? user.active : true} />
        Active
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnGap" defaultChecked={user ? user.notifyOnGap : true} />
        Notice when a share sentence is newly filed
      </label>
      <label>
        {user ? "Replacement password" : "Password"}
        <input name="password" type="password" autoComplete="new-password" minLength={8} maxLength={72} required={!user} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save account"}
      </button>
    </form>
  );
}

export function PostForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; published: boolean };
}) {
  const [state, action, pending] = useActionState(savePost, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        Title
        <input name="title" defaultValue={post?.title || ""} required minLength={4} />
      </label>
      <label>
        Address
        <input name="slug" defaultValue={post?.slug || ""} />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" defaultValue={post?.excerpt || ""} required minLength={12} />
      </label>
      <label>
        Body
        <textarea name="content" defaultValue={post?.content || ""} required minLength={40} style={{ minHeight: "16rem" }} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={post ? post.published : true} />
        Published
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </button>
    </form>
  );
}
