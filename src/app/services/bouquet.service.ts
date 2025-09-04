import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export class BouquetService {
    private bouquets = [
        {
            id: 1,
            name: 'Roses Rouges',
            price: 29.99,
            description: 'Un bouquet classique de roses rouges, symbole d\'amour et de passion.',
            imageUrl: 'assets/images/roses-rouges.jpg'
        },
        {
            id: 2,
            name: 'Fleurs des Champs',
            price: 24.99,
            description: 'Un mélange coloré de fleurs des champs pour une touche naturelle et joyeuse.',
            imageUrl: 'assets/images/fleurs-des-champs.jpg'
        },
        {
            id: 3,
            name: 'Orchidées Exotiques',
            price: 39.99,

            description: 'Un bouquet élégant d\'orchidées exotiques, parfait pour une occasion spéciale.',
            imageUrl: 'assets/images/orchidees-exotiques.jpg'
        },
        {
            id: 4,
            name: 'Tulipes Printanières',
            price: 19.99,
            description: 'Un bouquet frais de tulipes colorées, idéal pour célébrer le printemps.',
            imageUrl: 'assets/images/tulipes-printanieres.jpg'
        },
        {
            id: 5,
            name: 'Lys Blancs',
            price: 34.99,
            description: 'Un bouquet sophistiqué de lys blancs, symbole de pureté et d\'élégance.',
            imageUrl: 'assets/images/lys-blancs.jpg'
        },
        {
            id: 6,
            name: 'Mélange Tropical',
            price: 44.99,
            description: 'Un bouquet vibrant de fleurs tropicales pour une ambiance exotique.',
            imageUrl: 'assets/images/melange-tropical.jpg'
        },
        {
            id: 7,
            name: 'Pivoines Romantiques du Dieu outrageant',
            price: 99.99,
            description: 'Un bouquet somptueux de pivoines roses, parfait pour exprimer des sentiments profonds.',
            imageUrl: 'assets/images/pivoines-romantiques.jpg'
        }
    ]

    getBouquets() {
        return this.bouquets;
    }

    getBouquetById(id: number) {
        return this.bouquets.find(bouquet => bouquet.id === id);
    }
}