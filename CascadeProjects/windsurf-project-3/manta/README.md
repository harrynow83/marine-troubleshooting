# MANTA - Marine Automation Network Technology Architecture

MANTA is a professional, modular, industrial-grade marine automation platform.

## Product: MANTA Motion

The first product is MANTA Motion, a universal controller capable of replacing proprietary control boards used in yachts for:
- TV Lifts
- Linear Actuators
- Sliding Doors
- Hatches

## Architecture

- **Clean Architecture** - Hexagonal Architecture, SOLID principles
- **Dependency Injection** - Modular design with clear interfaces
- **State Machine** - Explicit state transitions
- **Event Driven** - Reactive system design
- **API First** - REST API for all operations
- **Offline First** - Local storage and caching
- **Feature Based Structure** - Organized by functionality

## Technology Stack

### Firmware
- **Hardware**: ESP32-S3
- **Build System**: PlatformIO
- **Framework**: Arduino Framework
- **RTOS**: FreeRTOS
- **File System**: LittleFS
- **Language**: C++20

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **State Management**: React Query
- **PWA**: Progressive Web App support

### Backend
- **Embedded REST API** on ESP32
- **WebSocket** for real-time updates
- **mDNS** for local discovery
- **OTA** for firmware updates
- **JSON** for data exchange

### Repository
- **Monorepo**: pnpm workspaces
- **Build System**: TurboRepo
- **Version Control**: GitHub
- **CI/CD**: GitHub Actions

## Project Structure

```
manta/
├── docs/                 # Documentation
├── firmware/            # ESP32 Firmware
│   ├── core/           # Core types and interfaces
│   ├── drivers/        # Hardware drivers
│   ├── hal/            # Hardware Abstraction Layer
│   ├── services/       # Business logic services
│   ├── motion/         # Motion control
│   ├── network/        # Network stack
│   ├── storage/        # Storage layer
│   ├── logger/         # Logging system
│   ├── ota/            # OTA updates
│   ├── diagnostics/    # Diagnostics framework
│   ├── profiles/       # Profile management
│   ├── api/            # REST API
│   └── src/            # Main application
├── web/                # Web interface
│   ├── frontend/       # React PWA
│   └── backend/        # Backend services
├── shared/             # Shared code
│   ├── types/          # TypeScript types
│   └── hardware/       # Hardware definitions
├── testing/            # Tests
└── scripts/            # Build and deployment scripts
```

## Getting Started

### Prerequisites
- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PlatformIO CLI
- ESP32-S3 development board

### Installation

```bash
# Install dependencies
pnpm install

# Build firmware
cd firmware
pio run

# Build frontend
cd web/frontend
pnpm build
```

### Local Web App Development

```bash
# Start both the mock API backend and the frontend together
pnpm dev:web
```

The frontend will proxy `/api/*` requests to the mock backend on port 3001, allowing the UI to run locally without hardware.

## API Endpoints

### Status
- `GET /api/status` - Get current device status

### Configuration
- `GET /api/config` - Get configuration
- `POST /api/config` - Update configuration

### Motor Control
- `POST /api/move/up` - Move motor up
- `POST /api/move/down` - Move motor down
- `POST /api/stop` - Stop motor
- `POST /api/calibrate` - Auto calibration

### System
- `GET /api/events` - Get event history
- `POST /api/reboot` - Reboot controller
- `POST /api/update` - OTA update

## State Machine

States:
- **BOOT** - System boot
- **INIT** - Initialization
- **READY** - Ready for commands
- **MOVING_UP** - Motor moving up
- **MOVING_DOWN** - Motor moving down
- **STOPPED** - Motor stopped
- **ERROR** - Error state
- **SAFE_MODE** - Safe mode
- **OTA** - Firmware update

## Configuration Model

```json
{
  "device": "TV Lift",
  "profile": "default",
  "voltage": "auto",
  "travel_time_up": 12,
  "travel_time_down": 11,
  "current_limit": 8,
  "soft_start": true,
  "soft_stop": true,
  "top_limit": "NC",
  "bottom_limit": "NC",
  "timeout": 20
}
```

## Development

### Coding Rules
- One responsibility per file
- Small classes and functions
- No duplicated logic
- No global variables
- RAII and const correctness (C++)
- Strict TypeScript
- Every feature requires tests

### Git Workflow
- Each change is a logical commit
- Never mix multiple functionalities
- Write descriptive commit messages

## License

Proprietary - All rights reserved

## Version

1.0.0 - Initial foundation
