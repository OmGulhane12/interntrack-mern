const base = '/api/applications';

async function request(path = '', options = {}) {
  const response = await fetch(`${base}${path}`, {
    ...options,
    headers: options.body ? { 'Content-Type': 'application/json' } : undefined
  });
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error(data?.message || 'The request failed. Check the API connection and try again.');
    error.fields = data?.errors || {};
    throw error;
  }
  if (response.status !== 204 && data === null) throw new Error('Unexpected response from the API.');
  return data;
}

export const api = {
  list: () => request(),
  create: data => request('', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: id => request(`/${id}`, { method: 'DELETE' })
};
