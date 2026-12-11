import { APIRequestContext, APIResponse } from '@playwright/test';
import { Device, DevicePayload } from './types';

/**
 * Thin typed wrapper over the public objects API (api.restful-api.dev).
 * Tests read like the API they describe; retries, headers and auth would live here.
 */
export class ObjectsApi {
  constructor(private readonly request: APIRequestContext) {}

  list(): Promise<APIResponse> {
    return this.request.get('/objects');
  }

  create(payload: DevicePayload): Promise<APIResponse> {
    return this.request.post('/objects', { data: payload });
  }

  get(id: string): Promise<APIResponse> {
    return this.request.get(`/objects/${id}`);
  }

  update(id: string, payload: DevicePayload): Promise<APIResponse> {
    return this.request.put(`/objects/${id}`, { data: payload });
  }

  remove(id: string): Promise<APIResponse> {
    return this.request.delete(`/objects/${id}`);
  }

  static async device(response: APIResponse): Promise<Device> {
    return (await response.json()) as Device;
  }
}
