package com.apartment.building.model;

import lombok.Data;
import java.util.ArrayList;
import java.util.List;

@Data
public class Building {
    private double requestedTemperature;
    private List<Room> rooms;

    public Building() {
        this.requestedTemperature = 20.0;
        this.rooms = new ArrayList<>();
    }

    public Building(double requestedTemperature) {
        this.requestedTemperature = requestedTemperature;
        this.rooms = new ArrayList<>();
    }

    public void addRoom(Room room) {
        rooms.add(room);
        room.updateHeatingCoolingStatus(requestedTemperature);
    }

    public void removeRoom(String roomId) {
        rooms.removeIf(room -> room.getId().equals(roomId));
    }

    public Room findRoomById(String roomId) {
        return rooms.stream()
                .filter(room -> room.getId().equals(roomId))
                .findFirst()
                .orElse(null);
    }

    public void updateRequestedTemperature(double newTemperature) {
        this.requestedTemperature = newTemperature;
        recalculateAllRoomStatuses();
    }

    public void recalculateAllRoomStatuses() {
        rooms.forEach(room -> room.updateHeatingCoolingStatus(requestedTemperature));
    }
}
