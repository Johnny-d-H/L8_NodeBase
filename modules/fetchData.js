export async function fetchUsers() {
  const state = { data: [], isLoading: true, error: null };
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    state.data = json;
    state.isLoading = false;
    return state;
  } catch (err) {
    state.error = err;
    state.isLoading = false;
    return state;
  }
}
