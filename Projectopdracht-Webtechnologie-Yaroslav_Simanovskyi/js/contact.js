const map = L.map("map").setView([51.2194, 4.4025], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

const customIcon = L.icon({
  iconUrl: "./assets/images/LevelUp_Logo.png",

  iconSize: [60, 60],
  iconAnchor: [30, 30],
  popupAnchor: [0, -30],

  className: "custom-marker",
});

L.marker([51.2301, 4.4162], {
  icon: customIcon,
})
  .addTo(map)
  .bindPopup("Onze eerste winkel");

L.marker([51.2188, 4.4035], {
  icon: customIcon,
})
  .addTo(map)
  .bindPopup("Onze grootste winkel");
