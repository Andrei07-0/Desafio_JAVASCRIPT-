

class Car {
    constructor(id, model, image, details) {
        this.id = id;
        this.model = model;
        this.image = image;
        this.details = details;
    }
}


const cars = [
    new Car('vehicle1', 'XL Cabine Simples 2.2', 'img/XL Cabine.jpg', {
        'Altura da caçamba (mm)': '811',
        'Altura do veículo (mm)': '1800',
        'Altura livre do solo (mm)': '232',
        'Capacidade de carga (P)': '1144',
        'Motor': '2.2',
        'Potência (cv)': '160',
        'Volume de caçamba (L)': '1422',
        'Roda': 'Aço estampado 16"',
        'Preço': 'R$ 183.850'
    }),
    new Car('vehicle2', 'XLS 2.2 Diesel 4x4 AT', 'img/xls 2.2 diesel.jpg', {
        'Altura da caçamba (mm)': '811',
        'Altura do veículo (mm)': '1821',
        'Altura livre do solo (mm)': '232',
        'Capacidade de carga (P)': '1040',
        'Motor': '2.2',
        'Potência (cv)': '160',
        'Volume de caçamba (L)': '1180',
        'Roda': 'Liga leve 17"',
        'Preço': 'R$ 220.690'
    }),
    new Car('vehicle3', 'Storm 3.2 Diesel 4x4 AT', 'img/storm.jpg', {
        'Altura da caçamba (mm)': '811',
        'Altura do veículo (mm)': '1848',
        'Altura livre do solo (mm)': '232',
        'Capacidade de carga (P)': '1040',
        'Motor': '3.2',
        'Potência (cv)': '200',
        'Volume de caçamba (L)': '1180',
        'Roda': 'Liga leve 17"',
        'Preço': 'R$ 222.790'
    })
];

let carsToCompare = [];

function getCarById(id) {
    for (let car of cars) {
        if (car.id === id) {
            return car;
        }
    }
    return null;
}

function setCarToCompare(checkbox) {
    const carId = checkbox.id;
    if (checkbox.checked) {
        if (carsToCompare.length < 2) {
            const car = getCarById(carId);
            if (car) {
                carsToCompare.push(car);
            }
        } else {
            checkbox.checked = false; 
            alert("Você pode selecionar apenas dois veículos para comparar.");
        }
    } else {
        carsToCompare = carsToCompare.filter(car => car.id !== carId);
    }
}

function showCompare() {
    if (carsToCompare.length !== 2) {
        alert("É necessário escolher dois veículos para comparar."); 
        return;
    }
    updateCompareTable();
    document.getElementById('compare-popup').style.display = 'flex';
}

function hideCompare() {
    document.getElementById('compare-popup').style.display = 'none';
}

function updateCompareTable() {
    const car1 = carsToCompare[0];
    const car2 = carsToCompare[1];

    document.getElementById('compare-img1').src = car1.image;
    document.getElementById('compare-img2').src = car2.image;

    
    let tableBody = '';
    for (const key in car1.details) {
        tableBody += `
            <tr>
                <td>${key}</td>
                <td>${car1.details[key]}</td>
                <td>${car2.details[key]}</td>
            </tr>
        `;
    }
    document.getElementById('compare-table-body').innerHTML = tableBody;
}

document.addEventListener('DOMContentLoaded', () => {
    const checkboxes = document.querySelectorAll('.comparison-section-new input[type="checkbox"]');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', () => setCarToCompare(cb));
    });

    const compareButton = document.querySelector('.compare-button');
    if (compareButton) {
        compareButton.addEventListener('click', showCompare);
    }

    const closePopupButton = document.querySelector('.close-popup');
    if (closePopupButton) {
        closePopupButton.addEventListener('click', hideCompare);
    }
});