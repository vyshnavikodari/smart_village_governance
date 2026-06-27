const calculateTax = (user) => {
    const ratePerSqFt = 2; // Flat rate for land
    const vehicleTax = { Tractor: 500, Car: 1000, Bike: 200 };
    
    let totalTax = user.property.areaSqFt * ratePerSqFt;
    
    // Add tax based on vehicle ownership
    user.vehicles.forEach(v => {
        totalTax += vehicleTax[v.vehicleType] || 0;
    });

    // Progressive income tax (e.g., 1% if income > 5L)
    if (user.income > 500000) {
        totalTax += user.income * 0.01;
    }

    return totalTax;
};