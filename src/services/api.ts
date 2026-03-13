import { Post, SiteSettings } from "../types";

export const fetchPosts = async (): Promise<Post[]> => {
  const res = await fetch("/api/posts");
  return res.json();
};

export const createPost = async (post: Partial<Post>): Promise<{ id: number }> => {
  const res = await fetch("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  });
  return res.json();
};

export const updatePost = async (id: number, post: Partial<Post>): Promise<void> => {
  await fetch("/api/posts/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  });
};

export const deletePost = async (id: number): Promise<void> => {
  await fetch("/api/posts/" + id, {
    method: "DELETE",
  });
};

export const fetchSettings = async (): Promise<SiteSettings> => {
  const res = await fetch("/api/settings");
  return res.json();
};

export const updateSettings = async (settings: Partial<SiteSettings>): Promise<void> => {
  await fetch("/api/settings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(settings),
  });
};

export const submitContact = async (contact: { name: string; phone: string; message: string }): Promise<void> => {
  await fetch("/api/contacts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(contact),
  });
};

export const fetchContacts = async (): Promise<any[]> => {
  const res = await fetch("/api/contacts");
  return res.json();
};
