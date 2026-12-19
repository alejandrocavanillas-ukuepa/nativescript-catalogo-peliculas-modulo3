import { Component } from "@angular/core";
import { RouterExtensions } from "@nativescript/angular";
import { isAndroid, Application } from "@nativescript/core";
import { PeliculasService, Pelicula } from "../servicios/peliculas.services";

declare var android: any;

@Component({
    selector: "ns-pelicula-form",
    standalone: false ,
    templateUrl: "./pelicula-form.component.html"
})
export class PeliculaFormComponent {
    nuevaPelicula: Pelicula = {
        id: 0,
        director: "",
        titulo: "",
        genero: "",
        anio: 2026,
        sinopsis: ""
    };

    constructor(
        private peliculasService: PeliculasService,
        private routerExtensions: RouterExtensions
    ) {}

    guardarPelicula(): void {
        this.nuevaPelicula.id = Date.now();
        this.peliculasService.agregarPelicula(this.nuevaPelicula); // Asegúrate de tener este método en tu servicio

        if (isAndroid) {
            const context = Application.android.context;
            android.widget.Toast.makeText(context, "Película guardada con éxito", android.widget.Toast.LENGTH_SHORT).show();
        }

        this.routerExtensions.back();
    }

    onBackTap(): void {
        this.routerExtensions.back();
    }
}