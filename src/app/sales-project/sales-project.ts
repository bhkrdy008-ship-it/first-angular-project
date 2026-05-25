import { Component } from '@angular/core';
import { salesList } from './salesList';

@Component({
  selector: 'app-sales-project',
  standalone: false,
  templateUrl: './sales-project-bootstrap.html',
  styleUrls: ['./sales-project.css'],
})
export class SalesProject {

  sales: salesList[] = [
    new salesList(1, 'Product A', 10.99, 100),
    new salesList(2, 'Product B', 19.99, 50),
    new salesList(3, 'Product C', 5.99, 200),
  ];

}
