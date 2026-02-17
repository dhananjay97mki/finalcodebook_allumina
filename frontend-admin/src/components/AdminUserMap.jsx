import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

/* ✅ FIX LEAFLET ICON ISSUE (DO ONCE HERE) */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const AdminUserMap = ({ users = [], height = "350px", zoom = 5 }) => {
  return (
    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={zoom}
      style={{
        height,
        width: "100%",
        borderRadius: "10px",
      }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {users.map(
        (u) =>
          u.location?.lat &&
          u.location?.lng && (
            <Marker
              key={u._id}
              position={[u.location.lat, u.location.lng]}
            >
              <Popup>
                <b>{u.name}</b>
                <br />
                City: {u.city || "N/A"}
                <br />
                Company: {u.company || "N/A"}
                <br />
                Role: {u.jobRole || "N/A"}
                <br />
                Graduation: {u.graduationYear || "N/A"}
              </Popup>
            </Marker>
          )
      )}
    </MapContainer>
  );
};

export default AdminUserMap;
