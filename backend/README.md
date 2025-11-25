# Building Control System Backend

Spring Boot application for managing apartment building temperature control.

## Requirements
- Java 17+
- Maven 3.6+

## Running the Application

### Using Maven
```bash
mvn spring-boot:run
```

### Building JAR
```bash
mvn clean package
java -jar target/building-control-1.0.0.jar
```

## API Endpoints

### Get Building Status
```
GET http://localhost:8080/api/building
```

### Update Building Temperature
```
PUT http://localhost:8080/api/building/temperature
Content-Type: application/json

{
  "temperature": 22.0
}
```

### Add Apartment
```
POST http://localhost:8080/api/rooms/apartment
Content-Type: application/json

{
  "id": "103",
  "ownerName": "John Doe"
}
```

### Add Common Room
```
POST http://localhost:8080/api/rooms/common
Content-Type: application/json

{
  "id": "LaundryRoom",
  "type": "LAUNDRY"
}
```

### Update Room
```
PUT http://localhost:8080/api/rooms/{id}
Content-Type: application/json

{
  "temperature": 23.0,
  "ownerName": "Jane Doe"
}
```

### Delete Room
```
DELETE http://localhost:8080/api/rooms/{id}
```

## Initial State
- Building requested temperature: 25.0°C
- Apartment 101 (random temperature 10-40°C)
- Apartment 102 (random temperature 10-40°C)
- Gym (random temperature 10-40°C)
- Library (random temperature 10-40°C)
