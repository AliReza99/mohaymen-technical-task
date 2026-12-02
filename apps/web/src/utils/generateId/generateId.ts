let nextId = 1;

export function generateId(): string {
  const id = String(nextId);
  nextId += 1;
  return id;
}
