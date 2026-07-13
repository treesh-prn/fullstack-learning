interface Customer{
    id: number;
    fullName: string;
    email: string;
    isActive: boolean;
}

const customers: Customer[] = [
    { id: 1, fullName: "Juan Dela Cruz", email: "jdc@example.com", isActive: true },
    { id: 2, fullName: "Maria Clara", email: "mc@example.com", isActive: true },
    { id: 3, fullName: "Jose Rizal", email: "ps@example.com", isActive: false },
];

customers.forEach(customer => {
    console.log(`${customer.fullName} (${customer.email}) - ${customer.isActive ? "Active" : "Inactive"}`);
});