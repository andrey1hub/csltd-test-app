import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';

@Injectable({
  providedIn: 'root'
})
export class InMemCarOwnersService implements InMemoryDbService {

  constructor() { }

  createDb() {
    let currYear: number = (new Date()).getFullYear()

    return {
      owners: [
        {
          id: 1,
          surname: 'Иванов',
          name: 'Иван',
          patronymic: 'Иванович',
          cars: [
            {
              id: 'AX1111HP',
              manufacturer: 'Mercedes-Benz',
              model: 'S1000',
              year: currYear
            }
          ]
        },
        {
          id: 2,
          surname: 'Алексеев',
          name: 'Алексей',
          patronymic: 'Алексеевич',
          cars: [
            {
              id: 'AX2222HP',
              manufacturer: 'Mercedes-Benz',
              model: 'S1000',
              year: currYear
            }
          ]
        },
        {
          id: 3,
          surname: 'Васильев',
          name: 'Василий',
          patronymic: 'Васильевич',
          cars: [
            {
              id: 'AX3333HP',
              manufacturer: 'Mercedes-Benz',
              model: 'S1000',
              year: currYear
            }
          ]
        },
        {
          id: 4,
          surname: 'Борисов',
          name: 'Борис',
          patronymic: 'Борисович',
          cars: [
            {
              id: 'AX4444HP',
              manufacturer: 'Mercedes-Benz',
              model: 'S1000',
              year: currYear
            }
          ]
        },
        {
          id: 5,
          surname: 'Иванова',
          name: 'Мария',
          patronymic: 'Ивановна',
          cars: [
            {
              id: 'AX5555HP',
              manufacturer: 'Mercedes-Benz',
              model: 'S1000',
              year: currYear
            }
          ]
        },
        {
          id: 6,
          surname: 'Алексеева',
          name: 'Юлия',
          patronymic: 'Алексеевна',
          cars: [
            {
              id: 'AX6666HP',
              manufacturer: 'Mercedes-Benz',
              model: 'S1000',
              year: currYear
            }
          ]
        },
        {
          id: 7,
          surname: 'Васильева',
          name: 'Наталья',
          patronymic: 'Васильевна',
          cars: [
            {
              id: 'AX7777HP',
              manufacturer: 'Mercedes-Benz',
              model: 'S1000',
              year: currYear
            }
          ]
        },
        {
          id: 8,
          surname: 'Борисова',
          name: 'Екатерина',
          patronymic: 'Борисовна',
          cars: [
            {
              id: 'AX8888HP',
              manufacturer: 'Mercedes-Benz',
              model: 'S1000',
              year: currYear
            }
          ]
        }
      ]
    }
  }

}
