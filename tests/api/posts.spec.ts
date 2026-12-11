import { expect, test } from '../../src/fixtures/test';
import { PostsApi } from '../../src/api/PostsApi';
import { Post, PostPayload } from '../../src/api/types';

const newPost: PostPayload = {
  userId: 7,
  title: 'Regression run for release 3.4',
  body: 'Every request form is submitted once and read back from the list.'
};

test.describe('Posts API', () => {
  test('returns a non-empty list of posts @smoke', async ({ postsApi }) => {
    const response = await postsApi.list();

    expect(response.status()).toBe(200);
    const posts = (await response.json()) as Post[];
    expect(Array.isArray(posts)).toBe(true);
    expect(posts.length).toBeGreaterThan(0);
    expect(posts[0]).toHaveProperty('id');
    expect(posts[0]).toHaveProperty('title');
  });

  test('reads a single post by id', async ({ postsApi }) => {
    const response = await postsApi.get(1);

    expect(response.status()).toBe(200);
    const post = await PostsApi.post(response);
    expect(post.id).toBe(1);
    expect(post.title.length).toBeGreaterThan(0);
  });

  test('creates a post and echoes the submitted values', async ({ postsApi }) => {
    const response = await postsApi.create(newPost);

    expect(response.status()).toBe(201);
    const created = await PostsApi.post(response);
    expect(created.id).toBeTruthy();
    expect(created.title).toBe(newPost.title);
    expect(created.body).toBe(newPost.body);
  });

  test('updates a post and echoes the new values', async ({ postsApi }) => {
    const response = await postsApi.update(1, { ...newPost, title: 'Updated title' });

    expect(response.status()).toBe(200);
    const updated = await PostsApi.post(response);
    expect(updated.title).toBe('Updated title');
    expect(updated.userId).toBe(newPost.userId);
  });

  test('deletes a post', async ({ postsApi }) => {
    const response = await postsApi.remove(1);

    expect(response.status()).toBe(200);
  });
});
