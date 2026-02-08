import { Avatar } from "@heroui/avatar";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";


export default function profile() {
    return (
        <section
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >

            <div
                className="col-span-1 md:col-span-full flex justify-center"
            >
                <Avatar
                    size="lg"
                    src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
                />
            </div>

            <Input
                placeholder="Nombre"
                label="ingresa tu nombre"
                type="text"
                variant="flat"
            />

            <Input
                defaultValue="Apellidos"
                label="Ingresa tus apellidos"
                type="text"
                variant="flat"
            />

            <Input
                defaultValue="junior@heroui.com"
                label="Email"
                type="email"
                variant="flat"
            />

            <Input
                defaultValue="Numero de telefono"
                label="Telefono"
                type="number"
                variant="flat"
            />

            <Input
                defaultValue="ingresa tu instagram"
                label="intagram"
                type="text"
                variant="flat"
            />

            <Input
                defaultValue="ingresa tu facebook"
                label="facebook"
                type="text"
                variant="flat"
            />

            <div
                className="col-span-full flex justify-center mt-5"
            >
                <Button
                    color="primary"
                >
                    Button
                </Button>
            </div>

        </section>
    );
}