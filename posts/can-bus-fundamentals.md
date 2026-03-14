# CAN Bus Fundamentals & Message Analysis

**Tags:** can-bus, automotive, protocol  
**Date:** 2026-02-20  
**Author:** Mohammed

## Introduction

The Controller Area Network (CAN) bus is a robust vehicle bus standard used in automotive systems. This writeup covers protocol fundamentals, frame structure, and practical sniffing techniques.

## What is CAN Bus?

CAN is a message-based protocol that allows microcontrollers and devices to communicate without a central host computer. Key characteristics:

- **Baud Rates:** 125 kbps, 250 kbps, 500 kbps, 1000 kbps
- **Message Length:** Up to 8 bytes of data
- **Arbitration:** ID-based priority (lower ID = higher priority)
- **Distance:** Up to 40 meters at high speeds

## CAN Frame Structure

### Standard Frame (11-bit ID)
```
┌─────────┬────────┬───────────┬──────────┬──────┬─────────┐
│ SOF (1) │ ID(11) │ RTR (1)   │ DLC (4)  │ Data │ CRC(15) │
└─────────┴────────┴───────────┴──────────┴──────┴─────────┘
```

- **SOF:** Start of Frame (1 bit)
- **ID:** Identifier (11 bits standard, 29 bits extended)
- **RTR:** Remote Transmission Request flag
- **DLC:** Data Length Code (0-8 bytes)
- **Data:** Payload (0-8 bytes)
- **CRC:** Cyclic Redundancy Check

### Extended Frame (29-bit ID)
Extended frames allow 29-bit identifiers for more addressing options in complex automotive systems.

## CAN Message Sniffing

### Tools & Hardware
- **PCAN-View:** Peak System CAN analyzer
- **CANalyst-II:** Chinese USB-CAN adapter (~$30)
- **Raspberry Pi + MCP2515:** DIY solution
- **Python-can library:** Software interface

### Practical Example: Python Sniffing

```python
import can

# Create a CAN bus instance
bus = can.interface.Bus(channel='can0', bustype='socketcan')

# Listen for messages
for msg in bus:
    print(f"ID: 0x{msg.arbitration_id:03X} | Data: {msg.data.hex()}")
    
    # Parse specific ECU message
    if msg.arbitration_id == 0x123:
        # Example: Engine RPM decoding
        rpm = (msg.data[2] << 8 | msg.data[3]) * 0.25
        print(f"Engine RPM: {rpm}")
```

## Real-World CAN IDs

Common automotive CAN messages:

| ID (Hex) | Message | Bytes | Example |
|----------|---------|-------|---------|
| 0x100 | Engine Status | 8 | RPM, Temp, Load |
| 0x101 | Transmission | 8 | Gear, Shift state |
| 0x102 | ABS Status | 8 | Wheel speeds |
| 0x200 | Steering Angle | 8 | Angle, Rate |

## Vulnerabilities

### Message ID Collision
Multiple ECUs can send to same ID causing conflicts.

### Lack of Authentication
CAN messages are not cryptographically signed by default.

### Replay Attacks
Captured messages can be replayed without validation.

## Mitigation Strategies

1. **Message Filtering:** Implement CAN acceptance filters
2. **Counter/Timestamp:** Add rolling counters to detect replays
3. **Secure Onboard Communication:** Use CAN-FD with encryption
4. **Network Segmentation:** Isolate critical ECUs

## Tools & Resources

- [python-can](https://python-can.readthedocs.io/)
- [PCAN-View Documentation](https://www.peak-system.com/)
- [CAN Bus Protocol Specification](https://en.wikipedia.org/wiki/CAN_bus)

## Conclusion

Understanding CAN bus protocol is essential for automotive security research. The protocol's simplicity makes it vulnerable to various attacks, but proper implementation of security controls mitigates most risks.

---

**References:**
- ISO 11898-1: CAN Protocol Specification
- NXP CAN Transceiver Datasheet