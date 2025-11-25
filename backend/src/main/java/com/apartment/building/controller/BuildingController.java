package com.apartment.building.controller;

import com.apartment.building.dto.ApartmentRequest;
import com.apartment.building.dto.CommonRoomRequest;
import com.apartment.building.dto.TemperatureRequest;
import com.apartment.building.dto.UpdateRoomRequest;
import com.apartment.building.model.Building;
import com.apartment.building.model.CommonRoom;
import com.apartment.building.model.Room;
import com.apartment.building.service.BuildingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class BuildingController {

    @Autowired
    private BuildingService buildingService;

    @GetMapping("/building")
    public ResponseEntity<Building> getBuilding() {
        return ResponseEntity.ok(buildingService.getBuilding());
    }

    @PutMapping("/building/temperature")
    public ResponseEntity<Building> updateBuildingTemperature(@RequestBody TemperatureRequest request) {
        buildingService.updateRequestedTemperature(request.getTemperature());
        return ResponseEntity.ok(buildingService.getBuilding());
    }

    @PostMapping("/rooms/apartment")
    public ResponseEntity<Room> addApartment(@RequestBody ApartmentRequest request) {
        Room apartment = buildingService.addApartment(request.getId(), request.getOwnerName());
        return ResponseEntity.ok(apartment);
    }

    @PostMapping("/rooms/common")
    public ResponseEntity<Room> addCommonRoom(@RequestBody CommonRoomRequest request) {
        Room commonRoom = buildingService.addCommonRoom(request.getId(), request.getType());
        return ResponseEntity.ok(commonRoom);
    }

    @PutMapping("/rooms/{id}")
    public ResponseEntity<Room> updateRoom(@PathVariable String id, @RequestBody UpdateRoomRequest request) {
        Room updatedRoom = buildingService.updateRoom(
                id,
                request.getTemperature(),
                request.getHeatingEnabled(),
                request.getCoolingEnabled(),
                request.getOwnerName(),
                request.getType()
        );

        if (updatedRoom == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updatedRoom);
    }

    @DeleteMapping("/rooms/{id}")
    public ResponseEntity<Void> deleteRoom(@PathVariable String id) {
        buildingService.removeRoom(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/rooms/{id}")
    public ResponseEntity<Room> getRoom(@PathVariable String id) {
        Room room = buildingService.getRoomById(id);
        if (room == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(room);
    }
}
