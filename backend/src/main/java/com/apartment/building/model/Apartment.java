package com.apartment.building.model;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
public class Apartment extends Room {
    private String ownerName;

    public Apartment() {
        super();
    }

    public Apartment(String id, String ownerName) {
        super(id);
        this.ownerName = ownerName;
    }
}
