/**
 * IExample — TypeScript model for the Example resource.
 * See: /docs/API_CONTRACTS.md for full definition.
 */
export interface IExample {
  id: number;
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  category: string;
  priority: number;
  createdAt: string;
  updatedAt: string;
}

export interface IExampleCreateDto {
  name: string;
  description: string;
  status: 'active' | 'inactive' | 'pending';
  category: string;
  priority: number;
}

export interface IExampleUpdateDto {
  name?: string;
  description?: string;
  status?: 'active' | 'inactive' | 'pending';
  category?: string;
  priority?: number;
}
