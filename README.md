# Flight Information

## Prerequisite
 - node.js

## Installation
1. Download the **LTS version** of Node.js from the [official website](https://nodejs.org/).
2. Run the installer and follow the instructions.
3. Verify installation:

   ```
   node -v
   npm -v
   ```

## Quick start
On the command line run :

```
 node index.js
```

## Input

Create an instance of Flight class with following order departureAirdrome, arrivalAirdrome, depatureTime, arrivalTime, location, airspace.

```
const flight = new Flight(
  departureAerodrome,
  arrivalAerodrome,
  departureTime,
  arrivalTime,
  location,
  airspace
);
```

## Output

To view flight information.

```
flight.getInfo()
```

```
Flight Information:
-------------------
From: LHR
To: JFK
Departure Time: 2025-09-05T14:00:00.000Z
Arrival Time: 2025-09-05T10:00:00.000Z
Current Location: (-3.7,40)
In Airspace: Yes
```
