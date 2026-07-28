// ELECTRO-SPEC Industrial Electronics Database

const PRODUCTS_DATA = [
    {
        id: "ARD-001-UNO",
        name: "Arduino Uno R3",
        sku: "ARD-001-UNO",
        category: "BOARDS",
        brand: "ARDUINO",
        price: 400,
        oldPrice: 480,
        stockStatus: "IN STOCK",
        stockCount: 142,
        rating: 4.9,
        reviewsCount: 88,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEciUNr0lxCiBQ-FlNZclVmkCPCIhSEJZgRX1KpqAv0AJQ09wmdLV4q_g82By0Uuc0su6eL_ROEK9sRnTcxM3urGPQg1NYfS49ZPg_SnLGkZLKEqzpS2fuk8eNtGjR-ZGN5YYzft9myftk45AN-O63_5g7A5Ss-H0CNChlxQ_6XKB3swlWDANZ03i6MVXr8wpKBnNXJ4xElKPTpPn1ubjuEkWviVzb6RwYGQxwxl866bpeo-8lHGE1vEBzSZXR8aLqlev7lsscAJl4",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDEciUNr0lxCiBQ-FlNZclVmkCPCIhSEJZgRX1KpqAv0AJQ09wmdLV4q_g82By0Uuc0su6eL_ROEK9sRnTcxM3urGPQg1NYfS49ZPg_SnLGkZLKEqzpS2fuk8eNtGjR-ZGN5YYzft9myftk45AN-O63_5g7A5Ss-H0CNChlxQ_6XKB3swlWDANZ03i6MVXr8wpKBnNXJ4xElKPTpPn1ubjuEkWviVzb6RwYGQxwxl866bpeo-8lHGE1vEBzSZXR8aLqlev7lsscAJl4",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBowLYe0LZj8u0BYEJZ99R3OIwJQmpnCBoBHMSy2HuHu5mmJYWyoWvG07O9Qjq6KhHPoRjHLmmBF9GiMyWS88nUiGfrZHvp_JZ08u9KQ9MeZC7qeUPXgf-NZMzkYlG_TY9OoRWVsZWuLVMwjIgnA2l4LD3qVsFsxX2OqyIViWul6RNTFgoET6oKvEbHWaAmxXW0WJHNMZlo-R0MKX99rE6BDKwgQ6TcH2XiHzAgHnjxSSXym6MCADX2JOCBuHXEA5GW-0mnBUYfNd0R"
        ],
        shortDesc: "ATmega328P Microcontroller, 16MHz Clock, 5V Operating Voltage, 14 Digital I/O Pins",
        fullDesc: "The Arduino Uno R3 is the benchmark development board for electronics prototyping and embedded control. Based on the ATmega328P AVR microcontroller, it features 14 digital input/output pins (6 of which can be used as PWM outputs), 6 analog inputs, a 16 MHz ceramic resonator, a USB connection, power jack, ICSP header, and a reset button.",
        specs: {
            "Microcontroller": "ATmega328P",
            "Clock Speed": "16 MHz",
            "Operating Voltage": "5V",
            "Input Voltage (Rec.)": "7-12V",
            "Digital I/O Pins": "14 (6 PWM)",
            "Analog Input Pins": "6",
            "Flash Memory": "32 KB (0.5 KB for bootloader)",
            "SRAM": "2 KB",
            "EEPROM": "1 KB",
            "USB Connectivity": "USB Type-B (ATmega16U2)",
            "Dimensions": "68.6 x 53.4 mm"
        },
        pinout: [
            { pin: "D0 / RX", function: "UART Receive (Serial data in)" },
            { pin: "D1 / TX", function: "UART Transmit (Serial data out)" },
            { pin: "D2 - D13", function: "Digital I/O (D3, D5, D6, D9, D10, D11 support PWM)" },
            { pin: "A0 - A5", function: "10-bit Analog Inputs (0-5V range)" },
            { pin: "5V / 3.3V", function: "Regulated Power Supply Outputs" },
            { pin: "VIN", function: "External Unregulated DC Input (7-12V)" }
        ],
        datasheetUrl: "#"
    },
    {
        id: "ARD-004-MIN",
        name: "Arduino Uno R4 Minima",
        sku: "ARD-004-MIN",
        category: "BOARDS",
        brand: "ARDUINO",
        price: 1899,
        oldPrice: 2100,
        stockStatus: "IN STOCK",
        stockCount: 65,
        rating: 4.9,
        reviewsCount: 42,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBowLYe0LZj8u0BYEJZ99R3OIwJQmpnCBoBHMSy2HuHu5mmJYWyoWvG07O9Qjq6KhHPoRjHLmmBF9GiMyWS88nUiGfrZHvp_JZ08u9KQ9MeZC7qeUPXgf-NZMzkYlG_TY9OoRWVsZWuLVMwjIgnA2l4LD3qVsFsxX2OqyIViWul6RNTFgoET6oKvEbHWaAmxXW0WJHNMZlo-R0MKX99rE6BDKwgQ6TcH2XiHzAgHnjxSSXym6MCADX2JOCBuHXEA5GW-0mnBUYfNd0R",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBowLYe0LZj8u0BYEJZ99R3OIwJQmpnCBoBHMSy2HuHu5mmJYWyoWvG07O9Qjq6KhHPoRjHLmmBF9GiMyWS88nUiGfrZHvp_JZ08u9KQ9MeZC7qeUPXgf-NZMzkYlG_TY9OoRWVsZWuLVMwjIgnA2l4LD3qVsFsxX2OqyIViWul6RNTFgoET6oKvEbHWaAmxXW0WJHNMZlo-R0MKX99rE6BDKwgQ6TcH2XiHzAgHnjxSSXym6MCADX2JOCBuHXEA5GW-0mnBUYfNd0R"
        ],
        shortDesc: "Renesas RA4M1 32-bit ARM Cortex-M4, 48MHz, 32KB RAM, 256KB Flash, USB-C",
        fullDesc: "The Arduino Uno R4 Minima brings 32-bit ARM Cortex-M4 architecture to the classic Uno form factor. Powered by the Renesas RA4M1 processor at 48 MHz, it features 32 KB RAM and 256 KB Flash memory, built-in DAC, CAN bus interface, USB-C port, and operational voltage support up to 24V.",
        specs: {
            "Microcontroller": "Renesas RA4M1 (ARM Cortex-M4)",
            "Clock Speed": "48 MHz",
            "Operating Voltage": "5V",
            "Input Voltage (Rec.)": "6-24V",
            "Digital I/O Pins": "14",
            "Analog Input Pins": "6 (12-bit ADC)",
            "DAC": "1x 12-bit DAC",
            "Flash Memory": "256 KB",
            "SRAM": "32 KB",
            "EEPROM": "8 KB",
            "USB Connectivity": "USB-C",
            "Interfaces": "CAN Bus, SPI, I2C, UART"
        },
        pinout: [
            { pin: "D0/RX, D1/TX", function: "Hardware Serial UART" },
            { pin: "D2 - D13", function: "32-bit Digital GPIOs (PWM capable)" },
            { pin: "A0 - A5", function: "12-bit Precision Analog Inputs" },
            { pin: "DAC Pin (A0)", function: "12-bit True Analog Output" },
            { pin: "CAN RX/TX", function: "Industrial CAN Bus Lines" }
        ],
        datasheetUrl: "#"
    },
    {
        id: "ESP-32-DEVKIT",
        name: "ESP32 DevKit V1",
        sku: "ESP-32-DEVKIT",
        category: "BOARDS",
        brand: "ESP32",
        price: 550,
        oldPrice: 650,
        stockStatus: "IN STOCK",
        stockCount: 210,
        rating: 4.8,
        reviewsCount: 154,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAueI4D6bYQ-HO99C90gaz08JudYOnyYv0zgrHMRlQ6Z8s8x1Fm3TxSyJa3yHkTHN7IhqmlmyeUfbD1AeJy8eap5nnQF3kH2hOEQl7OpaoBH6j5YSVOHGIudXVPxbQgR6bdj3nIIqxBZ2TaC4QkdSfZf9_eUzBYmj1jpghmuXASn3E1n1VQOMlEFtTwyVIwLDUAAKraF-nUyobDHmB7RRp1SSq-2w6jbqLtDA4Em5_Xdvll6I-0rkBwclIZBZz4x67licbGjTKHjGUX",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAueI4D6bYQ-HO99C90gaz08JudYOnyYv0zgrHMRlQ6Z8s8x1Fm3TxSyJa3yHkTHN7IhqmlmyeUfbD1AeJy8eap5nnQF3kH2hOEQl7OpaoBH6j5YSVOHGIudXVPxbQgR6bdj3nIIqxBZ2TaC4QkdSfZf9_eUzBYmj1jpghmuXASn3E1n1VQOMlEFtTwyVIwLDUAAKraF-nUyobDHmB7RRp1SSq-2w6jbqLtDA4Em5_Xdvll6I-0rkBwclIZBZz4x67licbGjTKHjGUX",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuC0bY6B-1YlNniwc9kCBEzvxIJfWPkxaP_oJ12vz8of357fI-m84icuC4zkk2DgELWei6V0FOFrvPnaUSHnlJrPTvs49eBEzsWOI6m6tRz4ylwOJa9965oIPhMcSKzkswJeMTfmf1qjKqYYc6AnCYsshdUaHmFef6g1RLe6qWu1jgz09uiHM7cNUzeETdzqwTmKmzAUwIpvwtDkp_KFrsjXXePxtMnVEZwZymTS3b3LkyZ_aVJfX5RFFnWv37NnN3j0js_Ctn4Bovs1"
        ],
        shortDesc: "Dual-core Tensilica LX6 240MHz, 802.11 b/g/n WiFi, Bluetooth 4.2 BLE, 520KB SRAM",
        fullDesc: "The ESP32 DevKit V1 is a low-power, high-performance IoT board featuring the ESP-WROOM-32 module. Integrated 2.4 GHz Wi-Fi and Bluetooth dual-mode wireless capability combined with 30 GPIO pins, touch sensors, ADC, DAC, and hardware acceleration make it the ideal core for smart automation and industrial IoT sensor nodes.",
        specs: {
            "Microcontroller": "ESP32 Dual-Core Tensilica LX6",
            "Clock Speed": "240 MHz",
            "Operating Voltage": "3.3V",
            "Input Voltage": "5V via Micro-USB / VIN",
            "Wireless": "Wi-Fi 802.11 b/g/n + Bluetooth v4.2 BR/EDR & BLE",
            "Flash Memory": "4 MB",
            "SRAM": "520 KB",
            "GPIO Pins": "30 GPIOs (ADC, DAC, PWM, I2C, SPI, UART)",
            "Touch Sensors": "10 Capacitive Touch Channels",
            "USB Interface": "CP2102 / CH340 USB-to-UART bridge"
        },
        pinout: [
            { pin: "GPIO 21 (SDA)", function: "I2C Data Line" },
            { pin: "GPIO 22 (SCL)", function: "I2C Clock Line" },
            { pin: "GPIO 1 (TX) / 3 (RX)", function: "Hardware UART0" },
            { pin: "VP / VN (GPIO 36/39)", function: "Ultra-low noise ADC1 channels" },
            { pin: "EN", function: "Chip Enable / Reset Switch Input" }
        ],
        datasheetUrl: "#"
    },
    {
        id: "RPI-005-8GB",
        name: "Raspberry Pi 5 - 8GB",
        sku: "RPI-005-8GB",
        category: "BOARDS",
        brand: "RASPBERRY PI",
        price: 6650,
        oldPrice: 7200,
        stockStatus: "LOW STOCK",
        stockCount: 8,
        rating: 5.0,
        reviewsCount: 76,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAOzj4IFx-GdeABYQU_tepFheZJxWDeT03CysZF6hzyTOaLu_UaU1vRDlo5dz59kpvEUVljMhFGlZZvI-VBW_rdoavHn1wT0HfD7odcD74LNBj28X3h0esgE8oMHhN4DEL4b7RzS5aHTjrb4Kd1LI9iNznxBQpw20IvmW-dw5l5UMoNiifpsKMt7YVXY36UN13izHuzxnoBk7xSVBwmy9OTnNiCDlVDhvWwfliUg8t2lruWdBhDlXMFIIrkjB2VN-0RJSgxkmByhYS",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCAOzj4IFx-GdeABYQU_tepFheZJxWDeT03CysZF6hzyTOaLu_UaU1vRDlo5dz59kpvEUVljMhFGlZZvI-VBW_rdoavHn1wT0HfD7odcD74LNBj28X3h0esgE8oMHhN4DEL4b7RzS5aHTjrb4Kd1LI9iNznxBQpw20IvmW-dw5l5UMoNiifpsKMt7YVXY36UN13izHuzxnoBk7xSVBwmy9OTnNiCDlVDhvWwfliUg8t2lruWdBhDlXMFIIrkjB2VN-0RJSgxkmByhYS"
        ],
        shortDesc: "2.4GHz Quad-core 64-bit ARM Cortex-A76, 8GB LPDDR4X SDRAM, PCIe 2.0, Dual 4K display",
        fullDesc: "Raspberry Pi 5 delivers 2-3x the CPU performance of Raspberry Pi 4. Featuring a 2.4GHz quad-core 64-bit Arm Cortex-A76 processor with Crypto extensions, VideoCore VII GPU supporting OpenGL ES 3.1, dual 4Kp60 HDMI display output, and a single-lane PCIe 2.0 interface for NVMe SSD expansion.",
        specs: {
            "Processor": "Broadcom BCM2712 Quad-core ARM Cortex-A76 @ 2.4GHz",
            "RAM": "8GB LPDDR4X-4267",
            "GPU": "VideoCore VII @ 800MHz (OpenGL ES 3.1, Vulkan 1.2)",
            "Display": "Dual micro-HDMI (4Kp60 with HDR support)",
            "Wireless": "Dual-band 802.11ac Wi-Fi + Bluetooth 5.0 / BLE",
            "Storage": "MicroSD slot (high-speed SDR104), PCIe 2.0 interface",
            "Ethernet": "Gigabit Ethernet with PoE+ support",
            "USB Ports": "2x USB 3.0 (5Gbps), 2x USB 2.0",
            "Power Input": "5V/5A DC via USB-C (Power Delivery enabled)"
        },
        pinout: [
            { pin: "40-Pin Header", function: "Standard Raspberry Pi GPIO Layout" },
            { pin: "PCIe Gen 2.0", function: "M.2 HAT connectivity for NVMe storage" },
            { pin: "MIPI CSI/DSI", function: "2x 4-lane Camera/Display transceivers" },
            { pin: "RTC Port", function: "Battery connector for Real-Time Clock" }
        ],
        datasheetUrl: "#"
    },
    {
        id: "STM-32-NUC",
        name: "STM32 Nucleo-64 L476RG",
        sku: "STM-32-NUC",
        category: "BOARDS",
        brand: "STM32",
        price: 1270,
        oldPrice: 1450,
        stockStatus: "IN STOCK",
        stockCount: 48,
        rating: 4.7,
        reviewsCount: 31,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwHvuprKJJyp53IjUjY8VDJO8_DdPqMNzLck_rOlYD7iTXytdGVVL0no8w5u7VlsupzQswaeqnubm0jyMgo8buUcGrwI-UczSltdIuo3MBhq-wDz32712hEv4rQImLgbE4xZlqkwFshLSZ1Kesl8sP3GSFKHYUTpNBosd-58u8Jls-RbGpgOuT81-007FP-1KId8OqheUH43vNI1_asWPwTTj5RzZF8wIfVXEGH-_yIGsv_1iaXbZDEX7z-D8Ej1Ute6xN86ypL9AX",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCwHvuprKJJyp53IjUjY8VDJO8_DdPqMNzLck_rOlYD7iTXytdGVVL0no8w5u7VlsupzQswaeqnubm0jyMgo8buUcGrwI-UczSltdIuo3MBhq-wDz32712hEv4rQImLgbE4xZlqkwFshLSZ1Kesl8sP3GSFKHYUTpNBosd-58u8Jls-RbGpgOuT81-007FP-1KId8OqheUH43vNI1_asWPwTTj5RzZF8wIfVXEGH-_yIGsv_1iaXbZDEX7z-D8Ej1Ute6xN86ypL9AX"
        ],
        shortDesc: "ARM Cortex-M4 80MHz with FPU, 1MB Flash, 128KB SRAM, ST-LINK/V2-1 Debugger",
        fullDesc: "The STM32 Nucleo-64 board provides an affordable and flexible way for users to try out new concepts and build prototypes with the STM32 microcontroller lines. Supports Arduino Uno V3 connectivity and ST morpho headers for full access to all MCU pins.",
        specs: {
            "Microcontroller": "STM32L476RG (ARM Cortex-M4)",
            "Clock Speed": "80 MHz",
            "Flash Memory": "1 MB",
            "SRAM": "128 KB",
            "Debugger": "Integrated ST-LINK/V2-1",
            "Connectors": "Arduino Uno V3 headers, ST morpho extension",
            "Power Supply": "USB VBUS or external 7-12V"
        },
        pinout: [
            { pin: "ST Morpho Headers", function: "Direct breakout for all 64 LQFP pins" },
            { pin: "Arduino Shield Headers", function: "Compatible with standard 5V/3.3V Uno shields" }
        ],
        datasheetUrl: "#"
    },
    {
        id: "SEN-004-HC04",
        name: "Ultrasonic Sensor HC-SR04",
        sku: "SEN-004-HC04",
        category: "SENSORS",
        brand: "GENERIC",
        price: 120,
        oldPrice: 160,
        stockStatus: "IN STOCK",
        stockCount: 350,
        rating: 4.6,
        reviewsCount: 112,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDarZNCqMGWP0dYCal1kL2Gtcy7sJiEGwG_cbvsumidJZye1LnJrie4gQ8H_CAZM5KZlmc6ow7mxYiX2zCO_ZGen_Vn7Dsty-_Bkyz3jfBjMx1NEbAJ84P0FllQ4bv6Ok3pMuZ9l7CXEYyozyDjRC2vn8B7LNiIaTN_AhfEK0rgEg83pCFuDE3tebOHDrSRH5hZ4F68d4nol9E6yeca9tAGWg8TXU7rAvv2lSI1V9G8jD0fTvVJkP0jDQKqOXz-LulbJs9lFbqRIkvw",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDarZNCqMGWP0dYCal1kL2Gtcy7sJiEGwG_cbvsumidJZye1LnJrie4gQ8H_CAZM5KZlmc6ow7mxYiX2zCO_ZGen_Vn7Dsty-_Bkyz3jfBjMx1NEbAJ84P0FllQ4bv6Ok3pMuZ9l7CXEYyozyDjRC2vn8B7LNiIaTN_AhfEK0rgEg83pCFuDE3tebOHDrSRH5hZ4F68d4nol9E6yeca9tAGWg8TXU7rAvv2lSI1V9G8jD0fTvVJkP0jDQKqOXz-LulbJs9lFbqRIkvw"
        ],
        shortDesc: "Non-contact range detection from 2cm to 400cm with 3mm precision",
        fullDesc: "The HC-SR04 ultrasonic distance sensor uses sonar to measure distance to an object from 2 cm to 400 cm with a range resolution of 3 mm. Includes transmitter, receiver, and control circuit.",
        specs: {
            "Operating Voltage": "5V DC",
            "Operating Current": "15mA",
            "Ultrasonic Frequency": "40 kHz",
            "Max Range": "400 cm (4 meters)",
            "Min Range": "2 cm",
            "Measuring Angle": "15 degrees"
        },
        pinout: [
            { pin: "VCC", function: "+5V Power Input" },
            { pin: "Trig", function: "Trigger Signal Input (10us TTL pulse)" },
            { pin: "Echo", function: "Echo Output Signal (high duration = distance)" },
            { pin: "GND", function: "Ground (0V)" }
        ],
        datasheetUrl: "#"
    },
    {
        id: "DSP-096-OLED",
        name: "OLED 0.96 inch I2C Display (128x64)",
        sku: "DSP-096-OLED",
        category: "DISPLAYS",
        brand: "GENERIC",
        price: 240,
        oldPrice: 300,
        stockStatus: "IN STOCK",
        stockCount: 180,
        rating: 4.9,
        reviewsCount: 95,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-gFZ9DqytRARv2F1Ek1Yde8YVdMp8VJxhnsiw1J9Yw7iVyh4E-st6OUM8qKEtaweu43yUHnk0MDgYn0jMEB5tXDwcN2rMX84QJ7jOwu6Av-LRQvKTPMLlNgSGzia6kRPQ6fj3QXmOZz56d6nnzcnAPgS_607QYcaShr-9nt6XmkxDUWh0d7dFKbP-h9HorxJfb1idFMfk4fqsSJ85zqufpT_fxIudpVgF6YSrJc1ox7zd3j24-6Iw6ZivDPOHWs8k1mOfw5E8sOZn",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB-gFZ9DqytRARv2F1Ek1Yde8YVdMp8VJxhnsiw1J9Yw7iVyh4E-st6OUM8qKEtaweu43yUHnk0MDgYn0jMEB5tXDwcN2rMX84QJ7jOwu6Av-LRQvKTPMLlNgSGzia6kRPQ6fj3QXmOZz56d6nnzcnAPgS_607QYcaShr-9nt6XmkxDUWh0d7dFKbP-h9HorxJfb1idFMfk4fqsSJ85zqufpT_fxIudpVgF6YSrJc1ox7zd3j24-6Iw6ZivDPOHWs8k1mOfw5E8sOZn"
        ],
        shortDesc: "SSD1306 Controller, Blue Graphic Display, 128x64 resolution, I2C interface",
        fullDesc: "Ultra-sharp 0.96 inch monochrome OLED display module with SSD1306 driver IC. Communicates over I2C protocol, requiring only two GPIO pins (SDA & SCL). High contrast and low power consumption.",
        specs: {
            "Display Controller": "SSD1306",
            "Resolution": "128 x 64 pixels",
            "Display Color": "Bright Blue / Yellow-Blue option",
            "Interface": "I2C (Address 0x3C or 0x3D)",
            "Operating Voltage": "3.3V - 5V DC"
        },
        pinout: [
            { pin: "GND", function: "Ground" },
            { pin: "VCC", function: "3.3V - 5V Power" },
            { pin: "SCL", function: "I2C Clock Line" },
            { pin: "SDA", function: "I2C Data Line" }
        ],
        datasheetUrl: "#"
    },
    {
        id: "PAS-RES-100",
        name: "Resistor Assortment Pack (100 pcs)",
        sku: "PAS-RES-100",
        category: "PASSIVES",
        brand: "GENERIC",
        price: 150,
        oldPrice: 180,
        stockStatus: "IN STOCK",
        stockCount: 500,
        rating: 4.8,
        reviewsCount: 64,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYoUFuazy756X5fKFwcIlDiBlZBWKNQ2Dyv3cGUq9MOkWoeiMvf0vrnQZMv3vy8KlDkzKikS97chYnUxzryg1JKEu1xhrdIifAm2iXaW609DGf7fjGuFGnYY9wycPSSKpLOryfdoRNopGZ6y1STfT8arVjV3CqQpaySAWBdCqZFffXrVfivGFD3bjhlEEDdJRcNdj0ynv7eC4bKDLEl9YcxN8DSeZOlOp734nkg2lkJnkMsS4Fdgozc4J_IhILK-vANfUomuqSsI5L",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBYoUFuazy756X5fKFwcIlDiBlZBWKNQ2Dyv3cGUq9MOkWoeiMvf0vrnQZMv3vy8KlDkzKikS97chYnUxzryg1JKEu1xhrdIifAm2iXaW609DGf7fjGuFGnYY9wycPSSKpLOryfdoRNopGZ6y1STfT8arVjV3CqQpaySAWBdCqZFffXrVfivGFD3bjhlEEDdJRcNdj0ynv7eC4bKDLEl9YcxN8DSeZOlOp734nkg2lkJnkMsS4Fdgozc4J_IhILK-vANfUomuqSsI5L"
        ],
        shortDesc: "1/4W Metal Film Resistors 1% Tolerance, 10 Values from 10Ω to 1MΩ",
        fullDesc: "Essential precision metal film resistor kit for prototyping. Includes 10 of each popular value: 10Ω, 100Ω, 220Ω, 330Ω, 1kΩ, 2.2kΩ, 4.7kΩ, 10kΩ, 100kΩ, 1MΩ with 1% high tolerance.",
        specs: {
            "Power Rating": "0.25 Watt (1/4W)",
            "Tolerance": "±1%",
            "Package": "Through-Hole Axial Lead (DO-35)",
            "Material": "Metal Film"
        },
        pinout: [],
        datasheetUrl: "#"
    },
    {
        id: "CL21A106KO",
        name: "Ceramic Capacitor 10uF",
        sku: "CL21A106KO-SMD",
        category: "PASSIVES",
        brand: "SAMSUNG",
        price: 4,
        oldPrice: 6,
        stockStatus: "IN STOCK",
        stockCount: 45200,
        rating: 4.9,
        reviewsCount: 140,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8QWnN3qxTeJ1cSTe3C8lpvzHB9SaT0gjkikqA_M1-dp_Nz-dZlcFgI_GZdaCGLcw70-rkPUj_VFwk1mZrJD1PVMA3Cv_7YPwWddv21Zab-b_zpVRtty5s-_3JuybNt5sbyOABQ2-_wgqdtndeO9trBm822DvS3iKP08xnr5iERnHF3leRkoBHjbGfeQ5JFXV5UoyCxPfBwmG-dMQphvNxxm1Q_pZzhsbmFtQMYXHcL7JOXztxVesCpHhEbqhfiHII6pu5WUMXPN6t",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuD8QWnN3qxTeJ1cSTe3C8lpvzHB9SaT0gjkikqA_M1-dp_Nz-dZlcFgI_GZdaCGLcw70-rkPUj_VFwk1mZrJD1PVMA3Cv_7YPwWddv21Zab-b_zpVRtty5s-_3JuybNt5sbyOABQ2-_wgqdtndeO9trBm822DvS3iKP08xnr5iERnHF3leRkoBHjbGfeQ5JFXV5UoyCxPfBwmG-dMQphvNxxm1Q_pZzhsbmFtQMYXHcL7JOXztxVesCpHhEbqhfiHII6pu5WUMXPN6t"
        ],
        shortDesc: "High-precision surface-mount 0805 ceramic capacitor, 10uF 16V X5R 10%",
        fullDesc: "Samsung Electro-Mechanics 0805 10uF SMD MLCC ceramic capacitor for high-frequency decoupling and power stability.",
        specs: {
            "Capacitance": "10 µF",
            "Voltage Rating": "16 V",
            "Package / Case": "0805 (2012 Metric)",
            "Temperature Coefficient": "X5R",
            "Tolerance": "±10%"
        },
        pinout: [],
        datasheetUrl: "#"
    },
    {
        id: "STM32F405RG",
        name: "STM32F405RG Micro",
        sku: "STM32F405RG-TR",
        category: "BOARDS",
        brand: "STM32",
        price: 995,
        oldPrice: 1100,
        stockStatus: "LOW STOCK",
        stockCount: 142,
        rating: 4.8,
        reviewsCount: 52,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEFXgHbbBBUL58FMPyYIp3iAd1lg2gr8h_ToAq_lV5bXXfAWSOFKWyhhjoHBwlBMHakkx24aoRq63jfM5tpd04NE1PPTu0yvqBaFWKIIlSYyE-qKA8PRk8B-4ZkkAzhgg699fZckRSYFbEK8Lf6HefNfREnQbDz1S2fPp61UzWVF8k2om1RMx1IC_XTRYlGu-pTyp6DN6RBEGSi3TsOc4IFQVGiONfsfxv6uJD7V3dDmNkkGQdEul6Fx2cltKqfySb-KaZkM7OoFf0",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBEFXgHbbBBUL58FMPyYIp3iAd1lg2gr8h_ToAq_lV5bXXfAWSOFKWyhhjoHBwlBMHakkx24aoRq63jfM5tpd04NE1PPTu0yvqBaFWKIIlSYyE-qKA8PRk8B-4ZkkAzhgg699fZckRSYFbEK8Lf6HefNfREnQbDz1S2fPp61UzWVF8k2om1RMx1IC_XTRYlGu-pTyp6DN6RBEGSi3TsOc4IFQVGiONfsfxv6uJD7V3dDmNkkGQdEul6Fx2cltKqfySb-KaZkM7OoFf0"
        ],
        shortDesc: "High-performance foundation line ARM Cortex-M4 32-bit MCU with FPU, 168MHz",
        fullDesc: "STMicroelectronics STM32F405RG 32-bit ARM Cortex-M4 MCU featuring 1MB Flash memory, 192KB SRAM, hardware cryptography, and advanced timers.",
        specs: {
            "Core": "ARM Cortex-M4 with FPU",
            "Clock Frequency": "168 MHz",
            "Flash Memory": "1 MB",
            "SRAM": "192 KB",
            "Package": "LQFP-64"
        },
        pinout: [],
        datasheetUrl: "#"
    },
    {
        id: "CON-HDMI-21",
        name: "HDMI 2.1 Connector",
        sku: "HDMI-21-SMT-G",
        category: "CONNECTORS",
        brand: "AMPHENOL",
        price: 175,
        oldPrice: 200,
        stockStatus: "OUT OF STOCK",
        stockCount: 0,
        rating: 4.7,
        reviewsCount: 29,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-KmNxUbsh0l0sLXZtAs6MiPU3jIk04oNIZ_gxoFeLN6-Os_SVUFwPUAO5QSDBrW-BSRHYc-MKtTO12vLN3SSHpqy9SqmsGBfgxviyWjl-7TSi2Ay5OPisHA4LhSxRDKIijxr9VPtiUL2StAn6MPd_SnqmP_UdeIZH_tfIade1RzeEBNuKk4ifGBd5-SQ8718kW4JnOxoOeOwcl_-_ABt8K6znxze0uQwz249qnJDZooVXcBQs10MoLt_2nDjDc1aDgwpQixbMmWxi",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB-KmNxUbsh0l0sLXZtAs6MiPU3jIk04oNIZ_gxoFeLN6-Os_SVUFwPUAO5QSDBrW-BSRHYc-MKtTO12vLN3SSHpqy9SqmsGBfgxviyWjl-7TSi2Ay5OPisHA4LhSxRDKIijxr9VPtiUL2StAn6MPd_SnqmP_UdeIZH_tfIade1RzeEBNuKk4ifGBd5-SQ8718kW4JnOxoOeOwcl_-_ABt8K6znxze0uQwz249qnJDZooVXcBQs10MoLt_2nDjDc1aDgwpQixbMmWxi"
        ],
        shortDesc: "Gold-plated 19-pin SMT HDMI 2.1 Female Receptacle Connector",
        fullDesc: "Amphenol ICC HDMI 2.1 high-speed receptacle connector with full electromagnetic shielding and surface mount hold-down tabs.",
        specs: {
            "Connector Type": "HDMI Type A Receptacle",
            "Standard": "HDMI 2.1 (48Gbps)",
            "Plating": "Gold Flash Contacts",
            "Mounting Type": "Right Angle SMT"
        },
        pinout: [],
        datasheetUrl: "#"
    },
    {
        id: "XFR-TOR-050",
        name: "Toroidal Transformer 50VA",
        sku: "70050-K1",
        category: "POWER",
        brand: "TALEMA",
        price: 3650,
        oldPrice: 4200,
        stockStatus: "IN STOCK",
        stockCount: 25,
        rating: 5.0,
        reviewsCount: 18,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDG0JTz8r_a4aGffdvJp6W6I2jMsXE6XtYOwqvzUt_aHsGVc6P_SAX4HXHwSVndGe69AEnwyh25rzfkDq2t9ugGb0x0k5zqBZhgIUpMui4xnCuWLDUSJrlTfMxJkbZRr35S4R2Q_IaG13cU-6rNHZNDcG1ob2Hg4LfuKd7CeCtvFmcc_YGlK_QMMepX1z1BKAqqBH0KIxod2My5T2r_5ATN8nfa7QW0r30HB_JiEbhytDjHZt0180nZOCSoxJ3WZJM0b35WWhmbkGw3",
        thumbnails: [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDG0JTz8r_a4aGffdvJp6W6I2jMsXE6XtYOwqvzUt_aHsGVc6P_SAX4HXHwSVndGe69AEnwyh25rzfkDq2t9ugGb0x0k5zqBZhgIUpMui4xnCuWLDUSJrlTfMxJkbZRr35S4R2Q_IaG13cU-6rNHZNDcG1ob2Hg4LfuKd7CeCtvFmcc_YGlK_QMMepX1z1BKAqqBH0KIxod2My5T2r_5ATN8nfa7QW0r30HB_JiEbhytDjHZt0180nZOCSoxJ3WZJM0b35WWhmbkGw3"
        ],
        shortDesc: "Dual 115V Primary, Dual 18V Secondary 50VA Low Noise Toroidal Transformer",
        fullDesc: "Talema 50VA open style toroidal power transformer with flexible flying leads and low radiated magnetic field.",
        specs: {
            "Power Rating": "50 VA",
            "Primary Voltage": "2x 115V AC",
            "Secondary Voltage": "2x 18V AC @ 1.38A",
            "Insulation Class": "Class B (130°C)"
        },
        pinout: [],
        datasheetUrl: "#"
    }
];

// Featured Engineering Projects with BOM
const PROJECTS_DATA = [
    {
        id: "PRJ-IOT-WEATHER",
        title: "Industrial IoT Environmental Station",
        difficulty: "INTERMEDIATE",
        timeEstimate: "3 Hours",
        author: "ElectroSpec Engineering Lab",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0bY6B-1YlNniwc9kCBEzvxIJfWPkxaP_oJ12vz8of357fI-m84icuC4zkk2DgELWei6V0FOFrvPnaUSHnlJrPTvs49eBEzsWOI6m6tRz4ylwOJa9965oIPhMcSKzkswJeMTfmf1qjKqYYc6AnCYsshdUaHmFef6g1RLe6qWu1jgz09uiHM7cNUzeETdzqwTmKmzAUwIpvwtDkp_KFrsjXXePxtMnVEZwZymTS3b3LkyZ_aVJfX5RFFnWv37NnN3j0js_Ctn4Bovs1",
        description: "Build an ultra-reliable wireless telemetry node that measures temperature, humidity, and distance using ESP32, displaying metrics on a crisp OLED screen while publishing MQTT telemetry to AWS IoT Core.",
        bom: [
            { productId: "ESP-32-DEVKIT", qty: 1, name: "ESP32 DevKit V1", price: 550 },
            { productId: "DSP-096-OLED", qty: 1, name: "OLED 0.96 inch Display", price: 240 },
            { productId: "SEN-004-HC04", qty: 1, name: "Ultrasonic Sensor HC-SR04", price: 120 },
            { productId: "PAS-RES-100", qty: 1, name: "Resistor Pack 100", price: 150 }
        ],
        codeSnippet: `#include <WiFi.h>
#include <Wire.h>
#include <Adafruit_SSD1306.h>

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64

Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22); // SDA=21, SCL=22
  display.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(WHITE);
  display.setCursor(0, 10);
  display.println("ELECTRO-SPEC IoT Node");
  display.display();
}`
    },
    {
        id: "PRJ-CAN-AUTOMATION",
        title: "Industrial CAN Bus Robotics Gateway",
        difficulty: "ADVANCED",
        timeEstimate: "5 Hours",
        author: "Automated Control Group",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBowLYe0LZj8u0BYEJZ99R3OIwJQmpnCBoBHMSy2HuHu5mmJYWyoWvG07O9Qjq6KhHPoRjHLmmBF9GiMyWS88nUiGfrZHvp_JZ08u9KQ9MeZC7qeUPXgf-NZMzkYlG_TY9OoRWVsZWuLVMwjIgnA2l4LD3qVsFsxX2OqyIViWul6RNTFgoET6oKvEbHWaAmxXW0WJHNMZlo-R0MKX99rE6BDKwgQ6TcH2XiHzAgHnjxSSXym6MCADX2JOCBuHXEA5GW-0mnBUYfNd0R",
        description: "Harness the built-in CAN Bus transceiver of the Arduino Uno R4 Minima to control industrial motor drivers and monitor telemetry with high noise immunity.",
        bom: [
            { productId: "ARD-004-MIN", qty: 1, name: "Arduino Uno R4 Minima", price: 1899 },
            { productId: "DSP-096-OLED", qty: 1, name: "OLED 0.96 inch Display", price: 240 }
        ],
        codeSnippet: `#include <Arduino_CAN.h>

void setup() {
  Serial.begin(115200);
  if (!CAN.begin(CanBitRate::BR_500k)) {
    Serial.println("CAN Init Failed!");
    while (1);
  }
  Serial.println("CAN Bus Ready at 500kbps");
}`
    }
];
