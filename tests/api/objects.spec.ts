import { expect, test } from '../../src/fixtures/test';
import { ObjectsApi } from '../../src/api/ObjectsApi';
import { Device, DevicePayload } from '../../src/api/types';

const newDevice: DevicePayload = {
  name: 'QA Portfolio Device',
  data: {
    year: 2026,
    price: 1849.99,
    'CPU model': 'Intel Core i9',
    'Hard disk size': '1 TB'
  }
};

test.describe('Objects API', () => {
  test('returns a non-empty list of objects @smoke', async ({ objectsApi }) => {
    const response = await objectsApi.list();

    expect(response.status()).toBe(200);
    const devices = (await response.json()) as Device[];
    expect(Array.isArray(devices)).toBe(true);
    expect(devices.length).toBeGreaterThan(0);
    expect(devices[0]).toHaveProperty('id');
    expect(devices[0]).toHaveProperty('name');
  });

  test('creates an object and reads the same values back', async ({ objectsApi }) => {
    const created = await objectsApi.create(newDevice);
    expect(created.status()).toBe(200);

    const device = await ObjectsApi.device(created);
    expect(device.id).toBeTruthy();
    expect(device.name).toBe(newDevice.name);

    const fetched = await objectsApi.get(device.id);
    expect(fetched.status()).toBe(200);
    const stored = await ObjectsApi.device(fetched);
    expect(stored.name).toBe(newDevice.name);
    expect(stored.data).toMatchObject({ year: 2026, price: 1849.99 });

    await objectsApi.remove(device.id);
  });

  test('updates an existing object', async ({ objectsApi }) => {
    const created = await objectsApi.create(newDevice);
    const device = await ObjectsApi.device(created);

    const updated = await objectsApi.update(device.id, {
      name: 'QA Portfolio Device (updated)',
      data: { year: 2027, price: 1999 }
    });
    expect(updated.status()).toBe(200);

    const stored = await ObjectsApi.device(updated);
    expect(stored.name).toBe('QA Portfolio Device (updated)');
    expect(stored.data).toMatchObject({ year: 2027, price: 1999 });

    await objectsApi.remove(device.id);
  });

  test('deletes an object and then reports it as gone', async ({ objectsApi }) => {
    const created = await objectsApi.create(newDevice);
    const device = await ObjectsApi.device(created);

    const deleted = await objectsApi.remove(device.id);
    expect(deleted.status()).toBe(200);

    const afterDelete = await objectsApi.get(device.id);
    expect(afterDelete.status()).toBe(404);
  });
});
