# FOAM CUTTING 2-AXIS DEVICE
### Makerspace Innovation Lab | Department of Mechanical Engineering | Sanjivani University

> **"Precision Engineering. Smart Automation. Creative Manufacturing."**

---

## 📌 Project Overview
This repository hosts the official engineering website, interactive 3D WebGL simulator, firmware, and technical documentation for the **FOAM CUTTING 2-AXIS DEVICE**, developed at the **Department of Mechanical Engineering, Sanjivani University**.

The photographed prototype is a partially assembled, two-axis rack-and-motor device with perpendicular X/Y rack sections, two visible motors and a thin wire support. Wire heating and full machine operation have not been verified.

### Key Objectives
1. **Develop an affordable CNC foam cutter** using accessible, high-reliability components.
2. **Explore two-axis movement** through the perpendicular X and Y rack arrangement.
3. **Improve cutting accuracy** by eliminating human hand tremors and freehand variance.
4. **Reduce manual effort** and operator fatigue during complex model carving.
5. **Minimize material wastage** through smooth thermal kerf vaporization.
6. **Create repeatable shapes** for architectural, aerospace, and packaging prototyping.

---

## 👥 Project Team & Mentorship

### Project Group Members
- **Samiksha Kale** – Project Group Member (Department of Mechanical Engineering)
- **Krushna Jamdar** – Project Group Member (Department of Mechanical Engineering)

  

### Faculty Guidance & Mentors
- **Dr. Kiran Wakchaure** – Director – Projects, Sanjivani University
- **Dr. Prathibha Sinha** – Faculty Mentor, Sanjivani University
- **Dr. Vasudeo Singh Singar** – Faculty Mentor, Sanjivani University
- **Dr. K. C. Bhosale** – Head of Department (HOD), Department of Mechanical Engineering, Sanjivani University

---

## ⚙️ Technical Specifications

| Parameter | Specification |
| :--- | :--- |
| **Kinematic Architecture** | Two perpendicular racks: X and Y directions; no independently verified Z axis |
| **Microcontroller** | Photographed controller model unverified |
| **Actuation** | Two motors visible; one label reads 28BYJ-48 5VDC |
| **Motor Drivers** | Plug-in modules visible on the CNC shield; exact model unverified |
| **Cutting Mechanism** | Thin wire support visible; wire material and heating unverified |
| **Thermal Range** | Not established from the available photograph |
| **Workpiece Materials** | EPS Foam, XPS Foam, Thermocol, Polyurethane Foam |

---

## 📁 Project Folder Structure

```text
foam-cutting-3-axis-device/
├── index.html                      # Main semantic HTML5 single-page application
├── style.css                       # Dark glassmorphic engineering design stylesheet
├── script.js                       # Interactive logic, 3D Three.js WebGL simulator, Lightbox
├── README.md                       # Comprehensive project documentation
└── assets/
    ├── images/
    │   ├── hero-machine.jpg        # Photorealistic 3D render of the machine assembly
    │   ├── cad-model.jpg           # SolidWorks isometric CAD model render
    │   ├── foam-cutting-action.jpg # Macro photograph of hot-wire thermal cutting action
    │   ├── electronics-setup.jpg   # Engineering workstation with Arduino & drivers
    │   ├── arduino-nano.svg        # Vector component diagram of Arduino Nano
    │   ├── stepper-motor-28byj.svg # Vector component diagram of 28BYJ-48 stepper
    │   ├── uln2003-driver.svg      # Vector component diagram of ULN2003 driver
    │   ├── hot-wire-assembly.svg   # Vector diagram of wire tensioning & thermal kerf
    │   ├── circuit-schematic.svg   # Vector schematic of complete system wiring
    │   ├── app-architectural.svg   # Architectural scale model application
    │   ├── app-packaging.svg       # Custom protective packaging insert application
    │   ├── app-aerodynamics.svg    # NACA aerodynamic airfoil wing application
    │   ├── avatar-krushna.svg      # Profile card avatar placeholder
    │   ├── avatar-samiksha.svg     # Profile card avatar placeholder
    │   ├── avatar-sanket.svg       # Profile card avatar placeholder
    │   ├── faculty-kiran.svg       # Faculty card avatar placeholder
    │   ├── faculty-prathibha.svg   # Faculty card avatar placeholder
    │   ├── faculty-vasudeo.svg     # Faculty card avatar placeholder
    │   └── faculty-bhosale.svg     # Faculty card avatar placeholder
    ├── cad/
    │   ├── cad-assembly-isometric.jpg # High-resolution CAD assembly render
    │   └── cad-exploded-view.svg      # Exploded CAD assembly breakdown diagram
    ├── icons/
    │   └── sanjivani-logo.svg      # Sanjivani University Makerspace vector emblem
    └── documents/
        ├── arduino_foam_cutter_firmware.ino # Existing source; hardware pin assignments unverified
        └── project-specifications.json      # Structured technical data sheet
```

