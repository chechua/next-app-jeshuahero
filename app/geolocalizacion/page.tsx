"use client"

/**
 * Implementar una ui con Hero y tailwindcss
 * 
 * input buscar direccion
 * Boton de buscar
 * 
 * Contenedor para el MAPA
 */
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { useEffect, useState } from "react";
import Map from "./Map";

export default function geolicalizacion() {
    // estado para el marcador (ubicacion)
    const [marker, setMarker] = useState<[number, number] | null> (null);

    //texto del input de direccion
    const [query, setQuery] = useState ("");

    //estado: buscando
    const [searching, setSearching] = useState(false);

    // centro del mapa
    const mapCenter: [number, number] = [18.5494, -98.4488];
    // coordenada de la utim

    const searchAddress = async () => {
        //llamar a la api de geocoding
        // y buscar la direccion

        //si no hay nada que buscar entonces no regresa nada
        if (!query) return;

        //pasar estado a buscando
        setSearching(true);

        //armar la url con el texto de busqueda
        const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${query}`
        );

        //convertir respuesta a json
        const data = await res.json();

        console.log(data);

        if (data.lenght > 0){
            setMarker([ parseFloat(data[0].lat), parseFloat(data[0].lon)]);
        }else {
            alert("No se encontraron resultados.")
        }

        setSearching(false);
    };

    // acceder a la geolocalizacion del dispositivo
    // solo al cargar esta pagina
    useEffect(() => {
        navigator.geolocation?.getCurrentPosition((res) => {
            //res contiene la respuesta de la ubicacion
            console.log(res);
            //nos quedamos con
            setMarker([res.coords.latitude, res.coords.longitude]);
        });
    }, []);

    return (
        <section
            className="flex flex-col gap-6"
        >
            <div
                className="flex flex-col gap-4 md:flex-row"
            >
                <Input
                    className="flex-1 md:flex-2"
                    label="Direccion"
                    placeholder="Calle a buscar"
                    type="Text"
                    variant="bordered"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

                <Button
                    className="flex-1"
                    color="primary"
                    size="lg"
                    onPress={searchAddress}
                    isLoading={searching}
                >
                    Buscar
                </Button>
            </div>

            <div className="bg-gray-200 h-[650px] w-full">
                <Map 
                center={mapCenter}
                marker={marker}
                />
            </div>


        </section>
    );
}