package com.apartment.building.dto;

import lombok.Data;

@Data
public class UpdateRoomRequest {
    private Double temperature;
    private Boolean heatingEnabled;
    private Boolean coolingEnabled;
    private String ownerName;
    private String type;
}
