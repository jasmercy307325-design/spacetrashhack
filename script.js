function simulateRecycling() {
    // 1. Get user inputs
    const crewSize = parseInt(document.getElementById('crew').value);
    const duration = parseInt(document.getElementById('duration').value);
    const recyclerChoice = document.getElementById('recycler').value;

    // 2. Define Base Daily Waste & Resource Metrics (per person)
    // Values are estimates based on NASA life support studies (e.g., OSCAR data)
    const dailyDryWaste_kg = 0.5; // Food packaging, trash, hygiene items
    const waterContent_kg = 1.5;  // Water in biological waste

    // 3. Total Mission Waste Volume
    const totalWaste_kg = crewSize * duration * dailyDryWaste_kg;
    const totalWater_kg = crewSize * duration * waterContent_kg;

    // 4. Calculate Results based on the "Hack" (Pyrolysis System)
    let finalWaterStatus;
    let fuelGenerated;
    let finalStorageVolume;

    // Pyrolysis system efficiency (The Hack)
    const waterRecoveryEfficiency = 0.95; // 95% of biological water recovered
    const methaneConversionRate = 0.05;  // 5% of dry waste mass converted to CH4 fuel

    if (recyclerChoice === 'yes') {
        // Option YES: Use the 'Hack'
        const waterRecovered = totalWater_kg * waterRecoveryEfficiency;
        const waterWasted = totalWater_kg - waterRecovered;
        fuelGenerated = totalWaste_kg * methaneConversionRate;
       
        // Assume recycled waste mass is reduced by 90%
        finalStorageVolume = totalWaste_kg * 0.1;
        finalWaterStatus = `+${waterRecovered.toFixed(0)} kg recovered / ${waterWasted.toFixed(0)} kg wasted`;
       
        // Visualization: High Fuel, Low Storage
        const fuelWidth = Math.min(fuelGenerated * 10, 100); // Scale for visual
        const storageWidth = Math.min(finalStorageVolume * 0.5, 100);
        visualizationOutput = `<div style="display: flex; flex-direction: column; gap: 5px; text-align: left;">
                                 <span style="background-color: #00cc00; width: ${fuelWidth}%; padding: 5px;">FUEL: ${fuelGenerated.toFixed(1)} kg</span>
                                 <span style="background-color: #ff4d4d; width: ${storageWidth}%; padding: 5px;">STORAGE: ${finalStorageVolume.toFixed(1)} kg</span>
                               </div>`;

    } else {
        // Option NO: Standard Storage/Venting (No Hack)
        const waterWasted = totalWater_kg; // All biological water vented/lost
        const waterRecovered = 0;
        fuelGenerated = 0;
        finalStorageVolume = totalWaste_kg; // All dry waste must be stored
        finalWaterStatus = `${waterRecovered.toFixed(0)} kg recovered / -${waterWasted.toFixed(0)} kg wasted`;

        // Visualization: No Fuel, High Storage
        const storageWidth = Math.min(finalStorageVolume * 0.1, 100);
        visualizationOutput = `<div style="display: flex; flex-direction: column; gap: 5px; text-align: left;">
                                 <span style="background-color: #6c757d; width: 5%; padding: 5px;">FUEL: 0 kg</span>
                                 <span style="background-color: #ff4d4d; width: ${storageWidth}%; padding: 5px;">STORAGE: ${finalStorageVolume.toFixed(1)} kg</span>
                               </div>`;
    }

    // 5. Output Results to the HTML
    document.getElementById('water-saved').innerText = `Water Status: ${finalWaterStatus}`;
    document.getElementById('fuel-generated').innerText = `Methane Fuel Generated: ${fuelGenerated.toFixed(1)} kg`;
    document.getElementById('storage-volume').innerText = `Final Waste Storage Volume: ${finalStorageVolume.toFixed(1)} kg`;
    document.getElementById('visualization').innerHTML = visualizationOutput;
   
    // Change border color based on resource recovery success
    const outputCard = document.getElementById('output');
    outputCard.style.border = (recyclerChoice === 'yes')
        ? '2px solid #00cc00' // Green for success
        : '2px solid #ff4d4d'; // Red for failure
}
