import { APIRequestContext, APIResponse } from '@playwright/test';
import { Post, PostPayload } from './types';

/**
 * Thin typed wrapper over the public posts API (jsonplaceholder.typicode.com).
 * Tests read like the API they describe; auth headers, retries or logging would
 * be added here and nowhere else.
 */
export class PostsApi {
  constructor(private readonly request: APIRequestContext) {}

  list(): Promise<APIResponse> {
    return this.request.get('/posts');
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/posts/${id}`);
  }

  create(payload: PostPayload): Promise<APIResponse> {
    return this.request.post('/posts', { data: payload });
  }

  update(id: number, payload: PostPayload): Promise<APIResponse> {
    return this.request.put(`/posts/${id}`, { data: payload });
  }

  remove(id: number): Promise<APIResponse> {
    return this.request.delete(`/posts/${id}`);
  }

  static async post(response: APIResponse): Promise<Post> {
    return (await response.json()) as Post;
  }
}
