import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { RouterExtensions } from "@nativescript/angular";
import { GestureEventData, View, Color, isAndroid, Application } from "@nativescript/core";
import { PeliculasService, Pelicula } from "../servicios/peliculas.services";

declare var android: any;

@Component({
    selector: "ns-pelicula-detail",
    standalone: false ,
    templateUrl: "./pelicula-detail.component.html"
})
export class PeliculaDetailComponent implements OnInit {
    @ViewChild("iconoFavorito", { static: false }) iconoFavorito!: ElementRef;
    pelicula: Pelicula | undefined;
    esFavorita: boolean = false;

    constructor(
        private route: ActivatedRoute,
        private peliculasService: PeliculasService,
        private routerExtensions: RouterExtensions
    ) {}

    ngOnInit(): void {
        const id = +this.route.snapshot.params.id;
        this.pelicula = this.peliculasService.getPeliculaById(id);
    }

    onBackTap(): void {
        this.routerExtensions.back();
    }

    onDoubleTapFavorito(args: any): void {
        this.esFavorita = !this.esFavorita;
        const vista = args.object as View;

        vista.animate({
            rotate: this.esFavorita ? 360 : 0,
            scale: { x: 1.4, y: 1.4 },
            backgroundColor: new Color(this.esFavorita ? "#FFF8DC" : "#FFFFFF"),
            duration: 400
        }).then(() => {
            return vista.animate({
                scale: { x: 1.0, y: 1.0 },
                duration: 200
            });
        });

        this.mostrarToast(this.esFavorita ? "¡Agregada a Favoritos!" : "Quitada de Favoritos");
    }

    onLongPressFavorito(args: any): void {
        const vista = args.object as View;
        vista.animate({
            rotate: 20,
            duration: 100
        }).then(() => vista.animate({ rotate: -20, duration: 100 }))
          .then(() => vista.animate({ rotate: 0, duration: 100 }));

        this.mostrarToast("Gesto Long Press detectado en la estrella");
    }

    mostrarToast(mensaje: string): void {
        if (isAndroid) {
            const context = Application.android.context;
            android.widget.Toast.makeText(context, mensaje, android.widget.Toast.LENGTH_SHORT).show();
        }
    }
}