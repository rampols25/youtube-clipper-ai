async function clip() {
  const url = document.getElementById('url').value;
  const start = document.getElementById('start').value;
  const end = document.getElementById('end').value;

  const res = await fetch('http://localhost:3000/clip', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ url, start, end })
  });

  const blob = await res.blob();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'clip.mp4';
  a.click();
}
