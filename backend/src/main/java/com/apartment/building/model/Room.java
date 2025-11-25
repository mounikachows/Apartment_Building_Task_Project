package com.apartment.building.model;

import lombok.Data;
import java.util.UUID;

@Data
public class Room {
    private String id;
    private double temperature;
    private boolean heatingEnabled;
    private boolean coolingEnabled;

    public Room() {
        this.id = UUID.randomUUID().toString();
        this.temperature = 10 + (Math.random() * 30);
        this.heatingEnabled = false;
        this.coolingEnabled = false;
    }

    public Room(String id) {
        this.id = id;
        this.temperature = 10 + (Math.random() * 30);
        this.heatingEnabled = false;
        this.coolingEnabled = false;
    }

    public void updateHeatingCoolingStatus(double requestedTemperature) {
        if (temperature < requestedTemperature) {
            heatingEnabled = true;
            coolingEnabled = false;
        } else if (temperature > requestedTemperature) {
            heatingEnabled = false;
            coolingEnabled = true;
        } else {
            heatingEnabled = false;
            coolingEnabled = false;
        }
    }
}
