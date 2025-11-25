# Building Control System

Full-stack application for managing apartment building temperature control with automatic heating/cooling status.

## 🏗️ Architecture

- **Backend**: Java 17 + Spring Boot 3.2.0 + Maven
- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS
- **Storage**: In-memory (for demonstration)
- **API**: RESTful

## 📋 Features

### Backend
- ✅ OOP with inheritance (Room → Apartment/CommonRoom)
- ✅ In-memory storage for building and rooms
- ✅ REST API for all CRUD operations
- ✅ Auto heating/cooling logic based on temperature
- ✅ CORS configured for frontend
- ✅ Initial state: 2 apartments, Gym, Library @ 25°C

### Frontend
- ✅ Real-time building dashboard
- ✅ Temperature control for the building
- ✅ Add/Edit/Delete rooms (Apartments & Common Rooms)
- ✅ Visual heating/cooling status indicators
- ✅ Responsive design
- ✅ Error handling with retry

## 🚀 Quick Start

### Option 1: Run Locally

#### Backend
```bash
cd backend
./mvnw spring-boot:run
# Or on Windows: mvnw.cmd spring-boot:run
```
Backend runs on: http://localhost:8080

#### Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: http://localhost:3000

### Option 2: Run with Docker
```bash
docker-compose up --build
```
- Backend: http://localhost:8080
- Frontend: http://localhost:3000

## 📁 Project Structure

```
java_next_js_apartment/
├── backend/                    # Spring Boot backend
│   ├── src/main/java/
│   │   └── com/apartment/building/
│   │       ├── model/         # Room, Apartment, CommonRoom, Building
│   │       ├── service/       # BuildingService (in-memory logic)
│   │       ├── controller/    # REST API endpoints
│   │       ├── dto/           # Request/Response objects
│   │       └── config/        # CORS and app config
│   ├── pom.xml
│   ├── Dockerfile
│   └── README.md
│
├── frontend/                  # Next.js frontend
│   ├── app/                   # Next.js app router
│   │   ├── page.tsx          # Main dashboard
│   │   └── layout.tsx        # Root layout
│   ├── components/           
│   │   ├── BuildingHeader.tsx
│   │   ├── RoomCard.tsx
│   │   └── AddRoomForm.tsx
│   ├── lib/
│   │   └── api.ts            # API service layer
│   ├── types/
│   │   └── index.ts          # TypeScript types
│   ├── Dockerfile
│   └── README.md
│
├── docker-compose.yml
└── README.md
```

## 🔌 API Endpoints

### Building
- `GET /api/building` - Get building with all rooms
- `PUT /api/building/temperature` - Update building temperature

### Rooms
- `POST /api/rooms/apartment` - Add apartment
- `POST /api/rooms/common` - Add common room
- `PUT /api/rooms/{id}` - Update room
- `DELETE /api/rooms/{id}` - Delete room
- `GET /api/rooms/{id}` - Get specific room

## 🎯 Requirements Implemented

### Core Features ✅
- [x] Backend in Java with Spring Boot
- [x] Frontend in Next.js with React
- [x] Room inheritance (Room → Apartment/CommonRoom)
- [x] Random initial temperatures (10-40°C)
- [x] Building with requested temperature
- [x] Auto heating/cooling logic
- [x] Initial state: 2 apartments (101, 102), Gym, Library @ 25°C
- [x] Full CRUD for rooms
- [x] Temperature update for building
- [x] Visual status display

### Extras Implemented ✅
- [x] Maven as build tool
- [x] Docker containerization
- [x] Clean Git structure (ready for commits)
- [x] TypeScript for type safety
- [x] Responsive UI design
- [x] Error handling

## 🧪 Testing

### Manual Testing
1. Start backend and frontend
2. Open http://localhost:3000
3. Test features:
   - View initial rooms (101, 102, Gym, Library)
   - Change building temperature
   - Add new apartment (ID: 103, Owner: John Doe)
   - Add new common room (ID: LaundryRoom, Type: LAUNDRY)
   - Edit room temperature
   - Delete a room
   - Observe heating/cooling status changes

### API Testing
Use the browser at http://localhost:8080/api/building or tools like Postman/curl.

## 📝 Assumptions & Design Decisions

1. **In-Memory Storage**: Used for simplicity and demonstration. Data resets on restart.
2. **Temperature Logic**: 
   - temp < requested → Heating ON
   - temp > requested → Cooling ON
   - temp = requested → Both OFF
3. **Temperature Range**: Set to 10-40°C for realistic building control
4. **CORS**: Enabled for localhost:3000 for local development
5. **Room IDs**: User-provided strings for flexibility
6. **Common Room Types**: Limited to GYM, LIBRARY, LAUNDRY as specified
7. **No Authentication**: Not required for this demonstration task

## 🐳 Docker Commands

```bash
# Build and run
docker-compose up --build

# Stop containers
docker-compose down

# View logs
docker-compose logs -f

# Rebuild specific service
docker-compose up --build backend
docker-compose up --build frontend
```

## 🔧 Development

### Backend Development
```bash
cd backend
./mvnw clean package      # Build
./mvnw spring-boot:run    # Run
./mvnw test               # Test
```

### Frontend Development
```bash
cd frontend
npm install               # Install dependencies
npm run dev              # Development server
npm run build            # Production build
npm start                # Production server
npm run lint             # Lint code
```

## 📦 Technologies Used

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Web
- Lombok
- Maven

### Frontend
- Next.js 15
- React 18
- TypeScript 5
- Tailwind CSS 3
- ESLint

## 👨‍💻 Author

Created as a full-stack developer task demonstrating:
- Java/Spring Boot backend development
- Next.js/React frontend development
- RESTful API design
- Docker containerization
- Clean code practices
- Git version control

## 📄 License

This project is for demonstration purposes.
