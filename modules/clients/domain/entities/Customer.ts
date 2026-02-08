//implementacion de la entidad Cliente
//las props mapearlas con los campos de la tabla
export interface Customer {
    id?: string,
    name: string,
    person: "FISICO" | "MORAL",
    email: string,
    numberphone?: string,
    rfc?: string,
    address: string,
    zipcode: string,
    
};