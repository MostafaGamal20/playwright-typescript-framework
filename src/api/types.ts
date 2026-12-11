export interface DeviceData {
  [key: string]: string | number;
}

export interface Device {
  id: string;
  name: string;
  data?: DeviceData | null;
}

export interface DevicePayload {
  name: string;
  data?: DeviceData;
}
