package com.apartment.building.dto;

import com.apartment.building.model.CommonRoom.CommonRoomType;
import lombok.Data;

@Data
public class CommonRoomRequest {
    private String id;
    private CommonRoomType type;
}
