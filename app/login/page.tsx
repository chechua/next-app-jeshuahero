import { login, signup } from './actions'
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";

export default function LoginPage() {
    return (
        <section>
            <form
                className='flex grid grid-cols-1 flex-cols gap-5 max-w-md mx-auto'
            >
                <Input
                    className="max-w-md" 
                    id="email" name="email" 
                    type="email" 
                    required 
                    placeholder='Email'
                />
                <Input
                    className="max-w-md" 
                    id="password" 
                    name="password" 
                    type="password" 
                    required 
                    placeholder='contrasena'
                />
                <div
                    className='flex gap-5 justify-center'
                >
                    <Button
                        color='success'
                        type='submit'
                        formAction={login as any}
                    >
                        Iniciar sesión
                    </Button>
                    <Button
                        color='danger'
                        type='submit'
                        formAction={signup as any}
                    >
                        Registrarse
                    </Button>
                </div>

            </form>
        </section>
    )
}