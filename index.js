// The starting data
const holidayDestinations = [
    { locationName: "Maldives", vacationType: "beach", budget: 1200 },
    { locationName: "Tokyo", vacationType: "city", budget: 800 },
    { locationName: "Swiss Alps", vacationType: "nature", budget: 1500 },
    { locationName: "Bali", vacationType: "beach", budget: 900 },
    { locationName: "New York", vacationType: "city", budget: 1100 }
];

// Step 1 & 2: Write your formatDestination function here
const formatDestination = (destination) => {
    let vacType = "";

    // For the record, I would have used a switch statement
    if (destination.vacationType === "beach") {
        vacType = "[Beach Getaway]";
    } else if (destination.vacationType === "city") {
        vacType = "[City Break]";
    } else if (destination.vacationType === "nature") {
        vacType = "[Nature Retreat]";
    } else {
        vacType = "[Unknown]";
    }

    return `${vacType} ${destination.locationName} (£${destination.budget})`;
}


// Step 3: Use .map() to create your formattedBrochure array here
const formattedBrochure = holidayDestinations.map(destination => formatDestination(destination));

// Step 4: console.log your formattedBrochure array
console.log(formattedBrochure);