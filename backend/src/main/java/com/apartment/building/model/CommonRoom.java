package com.apartment.building.model;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
public class CommonRoom extends Room {
    private CommonRoomType type;

    public CommonRoom() {
        super();
    }

    public CommonRoom(String id, CommonRoomType type) {
        super(id);
        this.type = type;
    }

    public enum CommonRoomType {
        GYM,
        LIBRARY,
        LAUNDRY
    }
}
