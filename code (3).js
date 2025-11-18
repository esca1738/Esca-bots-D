let map = L.map('map').setView([20, 0], 2);
L.tileLayer('https://{s}.{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
}).{
  maxZoom: 19,
}).addTo(map);

async function trackNumber() {
  const number = document.getElementById('phoneNumber').value;
  const output = document.getElementById('output');
  output.innerHTML = 'Fetching location...';

  // Use AbstractAPI or Numverify (you’ll need a free API key)
  const apiKey = 'YOUR_API_KEY';
  const url = `https://phonevalidation.abstractapi.com/v1/?api_key=${apiKey}&phone=${number}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (!data.country) {
      output.innerHTML = 'No data found.';
      return;
    }

    const lat = data.latitude || data.location?.latitude || 0;
    const lon = data.longitude || data.location?.longitude || 0;

    const marker = L.marker([lat, lon]).addTo(map);
    map.setView([lat, lon], 8);

    output.innerHTML = `
      <p><b>Number:</b> ${data.format?.international || number}</p>
      <p><b>Country:</b> ${data.country?.name}</p>
      <p><b>Carrier:</b> ${data.carrier || 'Unknown'}</p>
      <p><b>Location:</b> ${data.region || data.location || 'Unknown'}</p>
    `;
  } catch (err) {
    output.innerHTML = 'Error fetching location.';
  }
}
