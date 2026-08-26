export interface IObservador {
    actualizar(): void;
}

export interface ISujeto {
    agregarObservador(o: IObservador): void;
    eliminarObservador(o: IObservador): void;
    notificarObservadores(): void;
}
