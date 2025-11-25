package com.apartment.building.service;

import com.apartment.building.model.Apartment;
import com.apartment.building.model.Building;
import com.apartment.building.model.CommonRoom;
import com.apartment.building.model.Room;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;

@Service
public class BuildingService {
    private Building building;

    @PostConstruct
    public void init() {
        building = new Building(26.0);

        Apartment apt101 = new Apartment("101", "Owner of 101");
        building.addRoom(apt101);

        Apartment apt102 = new Apartment("102", "Owner of 102");
        building.addRoom(apt102);

        CommonRoom gym = new CommonRoom("Gym", CommonRoom.CommonRoomType.GYM);
        building.addRoom(gym);

        CommonRoom library = new CommonRoom("Library", CommonRoom.CommonRoomType.LIBRARY);
        building.addRoom(library);
    }

    public Building getBuilding() {
        return building;
    }

    public void updateRequestedTemperature(double temperature) {
        building.updateRequestedTemperature(temperature);
    }

    public Room addApartment(String id, String ownerName) {
        Apartment apartment = new Apartment(id, ownerName);
        building.addRoom(apartment);
        return apartment;
    }

    public Room addCommonRoom(String id, CommonRoom.CommonRoomType type) {
        CommonRoom commonRoom = new CommonRoom(id, type);
        building.addRoom(commonRoom);
        return commonRoom;
    }

    public void removeRoom(String roomId) {
        building.removeRoom(roomId);
    }

    public Room updateRoom(String roomId, Double temperature, Boolean heatingEnabled, 
                          Boolean coolingEnabled, String ownerName, String type) {
        Room room = building.findRoomById(roomId);
        if (room == null) {
            return null;
        }

        if (temperature != null) {
            room.setTemperature(temperature);
        }
        if (heatingEnabled != null) {
            room.setHeatingEnabled(heatingEnabled);
        }
        if (coolingEnabled != null) {
            room.setCoolingEnabled(coolingEnabled);
        }

        if (room instanceof Apartment && ownerName != null) {
            ((Apartment) room).setOwnerName(ownerName);
        }
        if (room instanceof CommonRoom && type != null) {
            ((CommonRoom) room).setType(CommonRoom.CommonRoomType.valueOf(type.toUpperCase()));
        }

        room.updateHeatingCoolingStatus(building.getRequestedTemperature());

        return room;
    }

    public Room getRoomById(String roomId) {
        return building.findRoomById(roomId);
    }
}
