export async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Network response was not ok');
  }
  return res.json(); // assuming response is JSON
}

export async function postJSON(url, data = {}) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json;charset=UTF-8' },
    body: JSON.stringify(data)
  });
  if (!res.ok) {
    throw new Error('Network response was not ok');
  }
  return res.json(); // assuming response is JSON
}
