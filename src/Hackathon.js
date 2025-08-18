"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Customer {
    static nextId = 1;
    id;
    name;
    email;
    phone;
    constructor(name, email, phone) {
        this.id = Customer.nextId++;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetail() {
        console.log(`ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}`);
    }
}
class Vehicle {
    static nextID = 1;
    id;
    type;
    rentalPricePerDay;
    isAvailable;
    constructor(type, rentalPricePerDay) {
        this.id = Vehicle.nextID++;
        this.type = type;
        this.rentalPricePerDay = rentalPricePerDay;
        this.isAvailable = true;
    }
    rent() {
        this.isAvailable = false;
    }
    returnVehicle() {
        this.isAvailable = true;
    }
    getDetails() {
        console.log(`ID: ${this.id}, Type: ${this.type}, Rental Price per Day: ${this.rentalPricePerDay}`);
    }
}
class Car extends Vehicle {
    features;
    insurancePolicy;
    constructor(type, rentalPricePerDay, features, insurancePolicy) {
        super(type, rentalPricePerDay);
        this.features = ["Dieu hoa", "GPS"];
        this.insurancePolicy = "Bao hiem toan dien, mien thuong $500";
    }
    calculateRentalCost(days) {
        return days * this.rentalPricePerDay;
    }
    getFeatures() {
        return this.features;
    }
    getInsurancePolicy() {
        return this.insurancePolicy;
    }
}
class Motorcycle extends Vehicle {
    features;
    insurancePolicy;
    constructor(type, rentalPricePerDay, features, insurancePolicy) {
        super(type, rentalPricePerDay);
        this.features = ["Mu bao hiem di kem"];
        this.insurancePolicy = "Bao hiem trach nhiem dan su co ban";
    }
    calculateRentalCost(days) {
        return days * this.rentalPricePerDay;
    }
    getFeatures() {
        return this.features;
    }
    getInsurancePolicy() {
        return this.insurancePolicy;
    }
}
class Truck extends Vehicle {
    features;
    insurancePolicy;
    constructor(type, rentalPricePerDay, features, insurancePolicy) {
        super(type, rentalPricePerDay);
        this.features = ["Thung hang lon", "Bung nang thuy luc"];
        this.insurancePolicy = "Bao hiem hang hoa va phuong tien thuong mai";
    }
    calculateRentalCost(days) {
        return days * this.rentalPricePerDay;
    }
    getFeatures() {
        return this.features;
    }
    getInsurancePolicy() {
        return this.insurancePolicy;
    }
}
class Rental {
    static nextId = 1;
    rentalId;
    customer;
    vehicle;
    days;
    totalCost;
    constructor(customer, vehicle, days) {
        this.rentalId = Rental.nextId++;
        this.customer = customer;
        this.vehicle = vehicle;
        this.days = days;
        this.totalCost = vehicle.calculateRentalCost(days);
    }
    getDetails() {
        console.log(`Rental ID: ${this.rentalId}, Customer: ${this.customer.name}, Vehicle: ${this.vehicle.type}, Days: ${this.days}, Total Cost: ${this.totalCost}`);
    }
}
class RentalAgency {
    vehicles;
    customers;
    rentals;
    constructor() {
        this.vehicles = [];
        this.customers = [];
        this.rentals = [];
    }
    addVehicle(vehicle) {
        this.vehicles.push(vehicle);
    }
    addCustomer(name, email, phone) {
        const customer = new Customer(name, email, phone);
        this.customers.push(customer);
        return customer;
    }
    rentVehicle(customerId, vehicleId, days) {
        const customer = this.customers.find(customer => customer.id === customerId);
        const vehicle = this.vehicles.find(vehicle => vehicle.id === vehicleId);
        if (!customer || !vehicle || !vehicle.isAvailable) {
            return null;
        }
        const rental = new Rental(customer, vehicle, days);
        this.rentals.push(rental);
        vehicle.rent();
        return rental;
    }
    returnVehicle(vehicleId) {
        const vehicle = this.vehicles.find(vehicle => vehicle.id === vehicleId);
        if (!vehicle) {
            console.log("Can't find the vehicle.");
        }
        else {
            vehicle.isAvailable = true;
        }
    }
    listAvailableVehicles() {
        const availableVehicles = this.vehicles.filter(vehicle => vehicle.isAvailable);
        if (availableVehicles.length === 0) {
            console.log("No available vehicles.");
        }
        else {
            console.log("Available vehicles:");
            availableVehicles.forEach(vehicle => {
                console.log(`ID: ${vehicle.id}, Type: ${vehicle.type}, Rental Price per Day: ${vehicle.rentalPricePerDay}`);
            });
        }
    }
    listCustomerRentals(customerId) {
        const customerRentals = this.rentals.filter(rental => rental.customer.id === customerId);
        if (customerRentals.length === 0) {
            console.log("Can't find any rentals for the customer.");
        }
        else {
            console.log("Rentals for the customer:");
            customerRentals.forEach(rental => {
                console.log(`Rental ID: ${rental.rentalId}, Vehicle: ${rental.vehicle.type}, Days: ${rental.days}, Total Cost: ${rental.totalCost}`);
            });
        }
    }
    calculateTotalRevenue() {
        return this.rentals.reduce((total, rental) => total + rental.totalCost, 0);
    }
    getVehicleTypeCount() {
        const vehicleCounts = {};
        this.vehicles.forEach(vehicle => {
            vehicleCounts[vehicle.type] = (vehicleCounts[vehicle.type] || 0) + 1;
        });
        console.log("Vehicle Type Count:");
        for (const type in vehicleCounts) {
            console.log(`${type}: ${vehicleCounts[type]}`);
        }
    }
    getVehicleFeatures(vehicleId) {
        const vehicle = this.vehicles.find(vehicle => vehicle.id === vehicleId);
        if (!vehicle) {
            console.log("Can't find the vehicle.");
        }
        else {
            console.log("Features:");
            vehicle.getFeatures().forEach(feature => {
                console.log(feature);
            });
        }
    }
    getVehicleInsurance(vehicleId) {
        const vehicle = this.vehicles.find(vehicle => vehicle.id === vehicleId);
        if (!vehicle) {
            console.log("Can't find the vehicle.");
        }
        else {
            console.log(`Insurance Policy: ${vehicle.getInsurancePolicy()}`);
        }
    }
}
const agency = new RentalAgency();
function runMenu() {
    let choice;
    do {
        choice = prompt(`===== MENU =====
1. Them khach hang
2. Them phuong tien
3. Thue xe
4. Tra xe
5. Hien thi danh sach xe con trong
6. Hien thi danh sach hop dong cua mot khach hang
7. Tinh va hien thi tong doanh thu
8. Dem so luong tung loai xe
9. Tim kiem va hien thi thong tin bang ma dinh danh
10. Hien thi tinh nang va chinh sach bao hiem cua mot xe
11. Thoat

Lua chon cua ban:`);
        switch (choice) {
            case "1":
                const name = prompt("Ten khach hang:") ?? "";
                const email = prompt("Email:") ?? "";
                const phone = prompt("So dien thoai:") ?? "";
                const customer = agency.addCustomer(name, email, phone);
                console.log(`Them khach hang thanh cong. ID khach hang: ${customer.id}`);
                break;
            case "2":
                const type = prompt("Loai phuong tien(Car, Truck, Motorcycle):") ?? "";
                const rentalPricePerDay = parseFloat(prompt("Gia thue moi ngay:") ?? "0");
                const features = prompt("Danh sach tinh nang:")?.split(",") ?? [];
                const insurancePolicy = prompt("Chinh sach bao hiem:") ?? "";
                if (type === "Car") {
                    const car = new Car(type, rentalPricePerDay, features, insurancePolicy);
                    agency.addVehicle(car);
                }
                else if (type === "Truck") {
                    const truck = new Truck(type, rentalPricePerDay, features, insurancePolicy);
                    agency.addVehicle(truck);
                }
                else if (type === "Motorcycle") {
                    const motorcycle = new Motorcycle(type, rentalPricePerDay, features, insurancePolicy);
                    agency.addVehicle(motorcycle);
                }
                console.log(`Them xe thanh cong.`);
                break;
            case "3":
                const customerId = parseInt(prompt("ID khach hang:") ?? "0");
                const vehicleId = parseInt(prompt("ID xe:") ?? "0");
                const days = parseInt(prompt("So ngay thue:") ?? "0");
                const order = agency.rentVehicle(customerId, vehicleId, days);
                if (order) {
                    console.log(`Thue xe thanh cong. ID hop dong: ${order.rentalId}`);
                }
                break;
            case "4":
                const vehicleId0 = parseInt(prompt("ID xe:") ?? "0");
                agency.returnVehicle(vehicleId0);
                console.log("Tra xe thanh cong.");
                break;
            case "5":
                agency.listAvailableVehicles();
                break;
            case "6":
                const customerOrderId = parseInt(prompt("ID khach hang:") ?? "0");
                agency.listCustomerRentals(customerOrderId);
                break;
            case "7":
                console.log(`Tong doanh thu: ${agency.calculateTotalRevenue()}`);
                break;
            case "8":
                agency.getVehicleTypeCount();
                break;
            case "9":
                const search = prompt("Chon doi tuong muon tim kiem(Customer, Vehicle):") ?? "";
                const searchId = parseInt(prompt("ID:") ?? "0");
                if (search === "Customer") {
                    const customer = agency.customers;
                    customer.filter(customer => customer.id === searchId).forEach(customer => customer.getDetail());
                }
                else if (search === "Vehicle") {
                    const vehicle = agency.vehicles;
                    vehicle.filter(vehicle => vehicle.id === searchId).forEach(vehicle => vehicle.getDetails());
                }
                break;
            case "10":
                const vehicleId2 = parseInt(prompt("ID xe:") ?? "0");
                agency.getVehicleInsurance(vehicleId2);
                break;
            case "11":
                console.log("Thoat chuong trinh!");
                break;
            default:
                console.log("Lua chon khong hop le, vui long chon lai!!");
        }
    } while (choice !== "11");
}
//# sourceMappingURL=Hackathon.js.map