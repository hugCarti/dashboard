import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BouquetService } from '../../services/bouquet.service';

@Component({
  selector: 'app-produits',
  imports: [ CommonModule ],
  templateUrl: './produits.html',
  styleUrl: './produits.scss'
})
export class Produits {
  bouquets: any[];

  constructor(private bouquetService: BouquetService) {
    this.bouquets = this.bouquetService.getBouquets();
  }
}
