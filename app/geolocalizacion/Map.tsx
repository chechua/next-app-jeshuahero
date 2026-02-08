"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

interface MapProps {
  center: [number, number];
  marker?: [number, number] | null;
}

export default function Map({ center, marker }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>();
  const markerRef = useRef<any>();
  const firstCenter = useRef(true);

  useEffect(() => {
    let L: typeof import("leaflet");

    (async () => {
      L = (await import("leaflet")).default;

      L.Icon.Default.mergeOptions({
        /*
        iconRetinaUrl: '/map/marker-icon-2x.png',
        iconUrl: '/map/marker-icon.png',
        shadowUrl: '/map/marker-shadow.png'
        */
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });
      
      if (!mapRef.current) return;

      // Crear mapa solo una vez
      if (!leafletMap.current) {
        leafletMap.current = L.map(mapRef.current).setView(center, 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap",
        }).addTo(leafletMap.current);
      }

      // Determinar si el marcador cambió
      const markerChanged =
        !markerRef.current ||
        (marker &&
          (marker[0] !== markerRef.current.getLatLng().lat ||
            marker[1] !== markerRef.current.getLatLng().lng));

      // Actualizar marcador si cambió
      if (markerChanged) {
        if (markerRef.current) {
          leafletMap.current.removeLayer(markerRef.current);
          markerRef.current = null;
        }

        if (marker) {
          markerRef.current = L.marker(marker).addTo(leafletMap.current);
          leafletMap.current.flyTo(marker, 13, { animate: true });
        } else if (firstCenter.current) {
          leafletMap.current.setView(center, 13);
        }
      }

      firstCenter.current = false;
    })();

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = undefined;
      }
    };
  }, [center, marker]);

  return <div ref={mapRef} style={{ height: "100%", minHeight: "650px", width: "100%" }} />;
}
