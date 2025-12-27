import { Episodio } from '../../episodios/entities/episodio.entity';
export declare class Serie {
    id: number;
    titulo: string;
    genero: string;
    sinopsis: string;
    urlPortada: string;
    episodios: Episodio[];
}
