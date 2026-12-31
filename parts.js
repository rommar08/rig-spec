// Realistic Philippine market budget-to-midrange PC components dataset
// Includes exact manufacturer specifications & bespoke technical SVG product visuals

window.RIG_PARTS = {
  cpu: [
    {
      id: "cpu-r5-5600",
      category: "cpu",
      brand: "AMD",
      visualVariant: "amd-am4",
      name: "AMD Ryzen 5 5600",
      subtitle: "6C / 12T · 3.5–4.4 GHz · Zen 3 Vermeer",
      price: 6850,
      watts: 65,
      socket: "AM4",
      cores: "6C / 12T",
      boost: "4.4 GHz",
      pcieGen: 4,
      maxMemSpeed: "DDR4-3200",
      hasIGPU: false,
      includedCooler: "Wraith Stealth",
      gameScore: 76,
      workScore: 74,
      tags: ["AM4", "6C/12T", "32MB L3", "PCIe 4.0", "65W"],
      exactSpecs: {
        "Architecture": "TSMC 7nm FinFET (Zen 3)",
        "Cores / Threads": "6 Cores / 12 Threads",
        "Base / Boost Clock": "3.5 GHz / Up to 4.4 GHz",
        "L2 / L3 Cache": "3 MB L2 / 32 MB L3",
        "Socket & PCIe": "AM4 · PCIe 4.0 x16",
        "Memory Support": "Dual-Channel DDR4-3200",
        "Integrated GPU": "None (Discrete GPU Required)",
        "TDP / Box Cooler": "65W · AMD Wraith Stealth"
      }
    },
    {
      id: "cpu-r5-5600g",
      category: "cpu",
      brand: "AMD",
      visualVariant: "amd-apu",
      name: "AMD Ryzen 5 5600G",
      subtitle: "6C / 12T · Radeon Vega 7 iGPU · Cezanne",
      price: 6490,
      watts: 65,
      socket: "AM4",
      cores: "6C / 12T",
      boost: "4.4 GHz",
      pcieGen: 3,
      maxMemSpeed: "DDR4-3200",
      hasIGPU: true,
      igpuName: "Radeon Vega 7 (7 CU @ 1900MHz)",
      includedCooler: "Wraith Stealth",
      gameScore: 68,
      workScore: 70,
      tags: ["AM4", "Vega 7 iGPU", "6C/12T", "PCIe 3.0", "65W"],
      exactSpecs: {
        "Architecture": "TSMC 7nm FinFET (Zen 3 APU)",
        "Cores / Threads": "6 Cores / 12 Threads",
        "Base / Boost Clock": "3.9 GHz / Up to 4.4 GHz",
        "L2 / L3 Cache": "3 MB L2 / 16 MB L3",
        "Socket & PCIe": "AM4 · PCIe 3.0",
        "Memory Support": "Dual-Channel DDR4-3200",
        "Integrated GPU": "Radeon Graphics (7 Cores, 1900 MHz)",
        "TDP / Box Cooler": "65W · AMD Wraith Stealth"
      }
    },
    {
      id: "cpu-i3-12100f",
      category: "cpu",
      brand: "INTEL",
      visualVariant: "intel-lga1700",
      name: "Intel Core i3-12100F",
      subtitle: "4P / 8T · 3.3–4.3 GHz · Alder Lake",
      price: 4950,
      watts: 58,
      socket: "LGA1700",
      cores: "4C / 8T",
      boost: "4.3 GHz",
      pcieGen: 5,
      maxMemSpeed: "DDR4-3200 / DDR5-4800",
      hasIGPU: false,
      includedCooler: "Intel Laminar RM1",
      gameScore: 66,
      workScore: 56,
      tags: ["LGA1700", "4C/8T", "12MB L3", "58W", "No iGPU"],
      exactSpecs: {
        "Architecture": "Intel 7 (Alder Lake-S)",
        "Cores / Threads": "4 P-Cores / 8 Threads",
        "Base / Turbo Clock": "3.3 GHz / Up to 4.3 GHz",
        "L2 / Smart Cache": "5 MB L2 / 12 MB Intel Smart Cache",
        "Socket & PCIe": "LGA1700 · PCIe 5.0 & 4.0",
        "Memory Support": "DDR4-3200 / DDR5-4800",
        "Integrated GPU": "None (Discrete GPU Required)",
        "Base / Max Power": "58W PBP / 89W MTP · Laminar RM1"
      }
    },
    {
      id: "cpu-i5-12400f",
      category: "cpu",
      brand: "INTEL",
      visualVariant: "intel-lga1700",
      name: "Intel Core i5-12400F",
      subtitle: "6P / 12T · 2.5–4.4 GHz · Alder Lake",
      price: 7450,
      watts: 65,
      socket: "LGA1700",
      cores: "6C / 12T",
      boost: "4.4 GHz",
      pcieGen: 5,
      maxMemSpeed: "DDR4-3200 / DDR5-4800",
      hasIGPU: false,
      includedCooler: "Intel Laminar RM1",
      gameScore: 79,
      workScore: 76,
      tags: ["LGA1700", "6C/12T", "18MB L3", "PCIe 5.0", "65W"],
      exactSpecs: {
        "Architecture": "Intel 7 (Alder Lake-S)",
        "Cores / Threads": "6 P-Cores / 12 Threads",
        "Base / Turbo Clock": "2.5 GHz / Up to 4.4 GHz",
        "L2 / Smart Cache": "7.5 MB L2 / 18 MB Smart Cache",
        "Socket & PCIe": "LGA1700 · PCIe 5.0 & 4.0",
        "Memory Support": "DDR4-3200 / DDR5-4800",
        "Integrated GPU": "None (Discrete GPU Required)",
        "Base / Max Power": "65W PBP / 117W MTP · Laminar RM1"
      }
    },
    {
      id: "cpu-r5-7500f",
      category: "cpu",
      brand: "AMD",
      visualVariant: "amd-am5",
      name: "AMD Ryzen 5 7500F",
      subtitle: "6C / 12T · 3.7–5.0 GHz · Zen 4 Raphael",
      price: 9450,
      watts: 65,
      socket: "AM5",
      cores: "6C / 12T",
      boost: "5.0 GHz",
      pcieGen: 5,
      maxMemSpeed: "DDR5-5200",
      hasIGPU: false,
      includedCooler: "Wraith Stealth",
      gameScore: 92,
      workScore: 88,
      tags: ["AM5", "6C/12T", "5.0GHz", "32MB L3", "65W"],
      exactSpecs: {
        "Architecture": "TSMC 5nm FinFET (Zen 4)",
        "Cores / Threads": "6 Cores / 12 Threads",
        "Base / Boost Clock": "3.7 GHz / Up to 5.0 GHz",
        "L2 / L3 Cache": "6 MB L2 / 32 MB L3",
        "Socket & PCIe": "AM5 · PCIe 5.0 (28 Lanes)",
        "Memory Support": "Dual-Channel DDR5-5200 (EXPO)",
        "Integrated GPU": "None (Discrete GPU Required)",
        "TDP / Box Cooler": "65W · AMD Wraith Stealth"
      }
    }
  ],
  motherboard: [
    {
      id: "mb-msi-b550m",
      category: "motherboard",
      brand: "MSI",
      visualVariant: "mobo-4dimm-wifi",
      name: "MSI B550M PRO-VDH WIFI",
      subtitle: "Micro-ATX · B550 · 4x DDR4 · Wi-Fi AC + BT",
      price: 5995,
      watts: 35,
      socket: "AM4",
      ramType: "DDR4",
      dimmSlots: 4,
      maxRamGB: 128,
      m2Slots: 2,
      pcieGen: 4,
      formFactor: "Micro-ATX (24.4 x 24.4 cm)",
      chipset: "B550 · mATX",
      tags: ["AM4", "DDR4", "4x DIMM", "Wi-Fi/BT", "Dual M.2"],
      exactSpecs: {
        "Socket / Chipset": "AMD AM4 · AMD B550 Chipset",
        "Form Factor": "Micro-ATX (244 mm x 244 mm)",
        "Memory Slots": "4x DDR4 DIMM · Max 128GB (4400+ OC)",
        "Expansion": "1x PCIe 4.0 x16 (Steel Armor), 2x PCIe 3.0 x1",
        "Storage": "2x M.2 (Gen4 x4 + Gen3 x4) · 4x SATA 6Gb/s",
        "Networking": "Realtek GbE LAN + Wi-Fi 5 (AC) & BT 4.2",
        "VRM & Audio": "4+2+1 Duet Rail VRM · Realtek ALC897 7.1",
        "Rear I/O Highlights": "Flash BIOS Button, HDMI, DP, VGA, 6x USB"
      }
    },
    {
      id: "mb-gigabyte-a520m",
      category: "motherboard",
      brand: "GIGABYTE",
      visualVariant: "mobo-2dimm",
      name: "Gigabyte A520M K V2",
      subtitle: "Micro-ATX · A520 · 2x DDR4 · Ultra Budget",
      price: 3350,
      watts: 30,
      socket: "AM4",
      ramType: "DDR4",
      dimmSlots: 2,
      maxRamGB: 64,
      m2Slots: 1,
      pcieGen: 3,
      formFactor: "Micro-ATX (23.3 x 19.8 cm)",
      chipset: "A520 · mATX",
      tags: ["AM4", "DDR4", "2x DIMM", "PCIe 3.0", "1x M.2"],
      exactSpecs: {
        "Socket / Chipset": "AMD AM4 · AMD A520 Chipset",
        "Form Factor": "Micro-ATX (233 mm x 198 mm)",
        "Memory Slots": "2x DDR4 DIMM · Max 64GB (5100 OC)",
        "Expansion": "1x PCIe 3.0 x16, 1x PCIe 3.0 x1",
        "Storage": "1x M.2 (PCIe 3.0 x4) · 4x SATA 6Gb/s",
        "Networking": "Realtek GbE LAN (1000 Mbps)",
        "VRM & Audio": "4+2 Phase Low RDS(on) · Realtek 7.1 Audio",
        "Rear I/O Highlights": "HDMI 2.1, D-Sub, 4x USB 3.2 Gen1, 2x USB 2.0"
      }
    },
    {
      id: "mb-asus-h610m",
      category: "motherboard",
      brand: "ASUS",
      visualVariant: "mobo-2dimm",
      name: "ASUS PRIME H610M-E D4",
      subtitle: "Micro-ATX · H610 · 2x DDR4 · Dual M.2",
      price: 4590,
      watts: 32,
      socket: "LGA1700",
      ramType: "DDR4",
      dimmSlots: 2,
      maxRamGB: 64,
      m2Slots: 2,
      pcieGen: 4,
      formFactor: "Micro-ATX (24.4 x 21.1 cm)",
      chipset: "H610 · mATX",
      tags: ["LGA1700", "DDR4", "2x DIMM", "Dual M.2", "PCIe 4.0"],
      exactSpecs: {
        "Socket / Chipset": "Intel LGA1700 · Intel H610 Chipset",
        "Form Factor": "Micro-ATX (244 mm x 211 mm)",
        "Memory Slots": "2x DDR4 DIMM · Max 64GB (3200 MHz)",
        "Expansion": "1x PCIe 4.0 x16, 1x PCIe 3.0 x1",
        "Storage": "2x M.2 (PCIe 3.0 x4 & x2) · 4x SATA 6Gb/s",
        "Networking": "Realtek 1Gb Ethernet",
        "VRM & Audio": "DIGI+ VRM · Realtek 7.1 Surround Audio",
        "Rear I/O Highlights": "DisplayPort, HDMI, D-Sub, 2x USB 3.2, 2x USB 2.0"
      }
    },
    {
      id: "mb-msi-b760m",
      category: "motherboard",
      brand: "MSI",
      visualVariant: "mobo-4dimm-wifi",
      name: "MSI PRO B760M-A WIFI",
      subtitle: "Micro-ATX · B760 · 4x DDR5 · Wi-Fi 6E + 2.5G",
      price: 8250,
      watts: 40,
      socket: "LGA1700",
      ramType: "DDR5",
      dimmSlots: 4,
      maxRamGB: 192,
      m2Slots: 2,
      pcieGen: 4,
      formFactor: "Micro-ATX (24.4 x 24.4 cm)",
      chipset: "B760 · mATX",
      tags: ["LGA1700", "DDR5", "4x DIMM", "Wi-Fi 6E", "2.5G LAN"],
      exactSpecs: {
        "Socket / Chipset": "Intel LGA1700 · Intel B760 Chipset",
        "Form Factor": "Micro-ATX (244 mm x 244 mm)",
        "Memory Slots": "4x DDR5 DIMM · Max 192GB (6800+ OC)",
        "Expansion": "2x PCIe 4.0 x16 (x16 & x4), 1x PCIe 3.0 x1",
        "Storage": "2x M.2 (PCIe 4.0 x4) · 4x SATA 6Gb/s",
        "Networking": "Realtek 2.5Gbps LAN + Intel Wi-Fi 6E & BT 5.3",
        "VRM & Audio": "12+1+1 Duet Rail VRM · Extended Heatsink",
        "Rear I/O Highlights": "2x HDMI 2.1, 2x DP 1.4, USB 3.2 Gen2 10Gbps"
      }
    },
    {
      id: "mb-asrock-b650m",
      category: "motherboard",
      brand: "ASROCK",
      visualVariant: "mobo-2dimm-heatsink",
      name: "ASRock B650M-HDV/M.2",
      subtitle: "Micro-ATX · B650 · 2x DDR5 · Dr.MOS VRM",
      price: 7650,
      watts: 40,
      socket: "AM5",
      ramType: "DDR5",
      dimmSlots: 2,
      maxRamGB: 96,
      m2Slots: 2,
      pcieGen: 5,
      formFactor: "Micro-ATX (24.4 x 22.6 cm)",
      chipset: "B650 · mATX",
      tags: ["AM5", "DDR5", "8+2+1 VRM", "PCIe 5.0 M.2", "2.5G LAN"],
      exactSpecs: {
        "Socket / Chipset": "AMD AM5 · AMD B650 Chipset",
        "Form Factor": "Micro-ATX (244 mm x 226 mm)",
        "Memory Slots": "2x DDR5 DIMM · Max 96GB (7200+ EXPO/XMP)",
        "Expansion": "2x PCIe 4.0 x16, 1x PCIe 4.0 x1, M.2 Wi-Fi Key-E",
        "Storage": "1x Blazing M.2 (PCIe 5.0 x4) + 1x Hyper M.2 (Gen4)",
        "Networking": "Dragon 2.5G LAN (RTL8125BG)",
        "VRM & Audio": "8+2+1 Power Phase, 50A Dr.MOS · Nahimic Audio",
        "Rear I/O Highlights": "BIOS Flashback, USB-C 3.2, HDMI, DisplayPort"
      }
    }
  ],
  ram: [
    {
      id: "ram-tforce-16-d4",
      category: "ram",
      brand: "TEAMGROUP",
      visualVariant: "ram-dual",
      name: "TeamGroup T-Force Vulcan Z 16GB",
      subtitle: "2x8GB DDR4-3200 · CL16-20-20-40 · 1.35V",
      price: 2190,
      watts: 8,
      ramType: "DDR4",
      sticks: 2,
      capacityLabel: "16GB (2x8GB)",
      speedLabel: "3200MT/s CL16",
      workBonus: 10,
      tags: ["DDR4", "16GB (2x8)", "3200MT/s", "CL16", "1.35V"],
      exactSpecs: {
        "Memory Type": "DDR4 U-DIMM (Non-ECC Unbuffered)",
        "Total Capacity": "16 GB Kit (2 x 8 GB Dual-Channel)",
        "Frequency / Bandwidth": "3200 MT/s (PC4-25600)",
        "CAS Latency & Timings": "CL16-20-20-40",
        "Operating Voltage": "1.35V (Intel XMP 2.0 / AMD Profile)",
        "Module Height": "32 mm Low-Profile Aluminum Spreader"
      }
    },
    {
      id: "ram-kingston-32-d4",
      category: "ram",
      brand: "KINGSTON",
      visualVariant: "ram-dual",
      name: "Kingston Fury Beast 32GB",
      subtitle: "2x16GB DDR4-3600 · CL18-22-22 · 1.35V",
      price: 3950,
      watts: 10,
      ramType: "DDR4",
      sticks: 2,
      capacityLabel: "32GB (2x16GB)",
      speedLabel: "3600MT/s CL18",
      workBonus: 18,
      tags: ["DDR4", "32GB (2x16)", "3600MT/s", "CL18", "XMP 2.0"],
      exactSpecs: {
        "Memory Type": "DDR4 U-DIMM (288-Pin)",
        "Total Capacity": "32 GB Kit (2 x 16 GB Dual-Channel)",
        "Frequency / Bandwidth": "3600 MT/s (PC4-28800)",
        "CAS Latency & Timings": "CL18-22-22",
        "Operating Voltage": "1.35V (XMP 2.0 & Ryzen Ready)",
        "Module Height": "34.1 mm Asymmetric Heat Spreader"
      }
    },
    {
      id: "ram-crucial-16-d5",
      category: "ram",
      brand: "CRUCIAL",
      visualVariant: "ram-single",
      name: "Crucial Pro Overclocking 16GB",
      subtitle: "1x16GB DDR5-6000 · CL36-38-38-80 · 1.35V",
      price: 3150,
      watts: 8,
      ramType: "DDR5",
      sticks: 1,
      capacityLabel: "16GB (1x16GB)",
      speedLabel: "6000MT/s CL36",
      workBonus: 13,
      tags: ["DDR5", "16GB (1x16)", "6000MT/s", "CL36", "EXPO/XMP"],
      exactSpecs: {
        "Memory Type": "DDR5 U-DIMM (On-Die ECC + PMIC)",
        "Total Capacity": "16 GB Single Module (1 x 16 GB)",
        "Frequency / Bandwidth": "6000 MT/s (PC5-48000)",
        "CAS Latency & Timings": "CL36-38-38-80",
        "Operating Voltage": "1.35V (Intel XMP 3.0 & AMD EXPO)",
        "Module Height": "35 mm Origami Aluminum Spreader"
      }
    },
    {
      id: "ram-gskill-32-d5",
      category: "ram",
      brand: "G.SKILL",
      visualVariant: "ram-dual",
      name: "G.Skill Flare X5 32GB",
      subtitle: "2x16GB DDR5-6000 · CL32-38-38-96 · EXPO",
      price: 6390,
      watts: 12,
      ramType: "DDR5",
      sticks: 2,
      capacityLabel: "32GB (2x16GB)",
      speedLabel: "6000MT/s CL32",
      workBonus: 22,
      tags: ["DDR5", "32GB (2x16)", "6000MT/s", "CL32", "AMD EXPO"],
      exactSpecs: {
        "Memory Type": "DDR5 U-DIMM (On-Die ECC + PMIC)",
        "Total Capacity": "32 GB Kit (2 x 16 GB Dual-Channel)",
        "Frequency / Bandwidth": "6000 MT/s (PC5-48000)",
        "CAS Latency & Timings": "CL32-38-38-96",
        "Operating Voltage": "1.35V (AMD EXPO & XMP Ready)",
        "Module Height": "33 mm Ultra-Low-Profile Matte Black"
      }
    }
  ],
  gpu: [
    {
      id: "gpu-rx-6600",
      category: "gpu",
      brand: "ASROCK",
      visualVariant: "gpu-dualfan",
      name: "ASRock Radeon RX 6600 Challenger D",
      subtitle: "8GB GDDR6 · 128-bit · 2491MHz Boost · Dual Fan",
      price: 11950,
      watts: 132,
      vram: "8GB GDDR6",
      shortChip: "RX 6600",
      lengthMM: 269,
      powerConnector: "1x 8-Pin PCIe",
      pcieInterface: "PCIe 4.0 x8",
      gameScore: 76,
      tags: ["8GB GDDR6", "128-bit", "269mm", "1x 8-Pin", "132W"],
      exactSpecs: {
        "GPU Architecture": "AMD RDNA 2 (Navi 23 · 1792 Stream Proc.)",
        "Boost / Game Clock": "Up to 2491 MHz / 2044 MHz",
        "VRAM & Bus": "8 GB GDDR6 · 128-bit · 14 Gbps (224 GB/s)",
        "Bus Interface": "PCIe 4.0 x8",
        "Card Dimensions": "269 x 132 x 41 mm (2-Slot)",
        "Power & TBP": "132W TBP · 1x 8-Pin PCIe Connector",
        "Display Outputs": "3x DisplayPort 1.4 DSC + 1x HDMI 2.1"
      }
    },
    {
      id: "gpu-rtx-3050",
      category: "gpu",
      brand: "PALIT",
      visualVariant: "gpu-singlefan",
      name: "Palit GeForce RTX 3050 StormX 6GB",
      subtitle: "6GB GDDR6 · 96-bit · Slot-Powered (No 8-Pin)",
      price: 10450,
      watts: 70,
      vram: "6GB GDDR6",
      shortChip: "RTX 3050",
      lengthMM: 162,
      powerConnector: "None (Slot Powered)",
      pcieInterface: "PCIe 4.0 x8",
      gameScore: 58,
      tags: ["6GB GDDR6", "96-bit", "162mm ITX", "No 8-Pin", "70W"],
      exactSpecs: {
        "GPU Architecture": "NVIDIA Ampere (2304 CUDA · RT + Tensor)",
        "Base / Boost Clock": "1042 MHz / 1470 MHz",
        "VRAM & Bus": "6 GB GDDR6 · 96-bit · 14 Gbps (168 GB/s)",
        "Bus Interface": "PCIe 4.0 x8",
        "Card Dimensions": "162 x 117 x 40 mm (Mini-ITX 2-Slot)",
        "Power & TGP": "70W TGP · PCIe Slot-Powered (No Cable)",
        "Display Outputs": "1x DisplayPort 1.4a, 1x HDMI 2.1, 1x DVI-D"
      }
    },
    {
      id: "gpu-rtx-4060",
      category: "gpu",
      brand: "ZOTAC",
      visualVariant: "gpu-dualfan",
      name: "Zotac Gaming RTX 4060 Twin Edge",
      subtitle: "8GB GDDR6 · 128-bit · DLSS 3 · 221mm Compact",
      price: 17995,
      watts: 115,
      vram: "8GB GDDR6",
      shortChip: "RTX 4060",
      lengthMM: 221,
      powerConnector: "1x 8-Pin PCIe",
      pcieInterface: "PCIe 4.0 x8",
      gameScore: 86,
      tags: ["8GB GDDR6", "DLSS 3", "221mm", "1x 8-Pin", "115W"],
      exactSpecs: {
        "GPU Architecture": "NVIDIA Ada Lovelace (3072 CUDA · 3rd RT)",
        "Boost Clock": "Up to 2460 MHz",
        "VRAM & Bus": "8 GB GDDR6 · 128-bit · 17 Gbps (272 GB/s)",
        "Bus Interface": "PCIe 4.0 x8",
        "Card Dimensions": "221.4 x 122.7 x 43.1 mm (2-Slot)",
        "Power & TGP": "115W TGP · 1x 8-Pin PCIe Connector",
        "Display Outputs": "3x DisplayPort 1.4a + 1x HDMI 2.1a"
      }
    },
    {
      id: "gpu-rx-7600",
      category: "gpu",
      brand: "SAPPHIRE",
      visualVariant: "gpu-dualfan",
      name: "Sapphire Pulse Radeon RX 7600",
      subtitle: "8GB GDDR6 · 128-bit · RDNA 3 · AV1 Encode",
      price: 15950,
      watts: 165,
      vram: "8GB GDDR6",
      shortChip: "RX 7600",
      lengthMM: 240,
      powerConnector: "1x 8-Pin PCIe",
      pcieInterface: "PCIe 4.0 x8",
      gameScore: 84,
      tags: ["8GB GDDR6", "RDNA 3", "240mm", "1x 8-Pin", "165W"],
      exactSpecs: {
        "GPU Architecture": "AMD RDNA 3 (Navi 33 · 2048 Stream Proc.)",
        "Boost / Game Clock": "Up to 2755 MHz / 2355 MHz",
        "VRAM & Bus": "8 GB GDDR6 · 128-bit · 18 Gbps + 32MB Infinity",
        "Bus Interface": "PCIe 4.0 x8",
        "Card Dimensions": "240 x 107.1 x 44.07 mm (2-Slot)",
        "Power & TBP": "165W TBP · 1x 8-Pin PCIe Connector",
        "Display Outputs": "3x DisplayPort 1.4 + 1x HDMI 2.1"
      }
    },
    {
      id: "gpu-rx-6750xt",
      category: "gpu",
      brand: "XFX",
      visualVariant: "gpu-triplefan",
      name: "XFX Speedster QICK 319 RX 6750 XT",
      subtitle: "12GB GDDR6 · 192-bit · Triple Fan · 323mm",
      price: 21450,
      watts: 250,
      vram: "12GB GDDR6",
      shortChip: "RX 6750XT",
      lengthMM: 323,
      powerConnector: "2x 8-Pin PCIe",
      pcieInterface: "PCIe 4.0 x16",
      gameScore: 96,
      tags: ["12GB GDDR6", "192-bit", "323mm", "2x 8-Pin", "250W"],
      exactSpecs: {
        "GPU Architecture": "AMD RDNA 2 (Navi 22 · 2560 Stream Proc.)",
        "Boost / Game Clock": "Up to 2600 MHz / 2495 MHz",
        "VRAM & Bus": "12 GB GDDR6 · 192-bit · 18 Gbps (432 GB/s)",
        "Bus Interface": "PCIe 4.0 x16 (Full 16 Lanes)",
        "Card Dimensions": "323 x 132 x 51 mm (2.6-Slot Triple Fan)",
        "Power & TBP": "250W TBP · 2x 8-Pin PCIe Connectors",
        "Display Outputs": "3x DisplayPort 1.4 DSC + 1x HDMI 2.1"
      }
    }
  ],
  storage: [
    {
      id: "ssd-kingston-500",
      category: "storage",
      brand: "KINGSTON",
      visualVariant: "nvme-bare",
      name: "Kingston NV2 500GB NVMe",
      subtitle: "M.2 2280 · PCIe 4.0 x4 · 3500/2100 MB/s",
      price: 2150,
      watts: 5,
      sizeLabel: "500GB M.2",
      busLabel: "PCIe 4.0 x4",
      pcieGen: 4,
      tags: ["500GB", "M.2 2280", "Gen4 x4", "3500MB/s", "160 TBW"],
      exactSpecs: {
        "Capacity & Form": "500 GB · M.2 2280 Single-Sided",
        "Bus Interface": "PCIe 4.0 x4 NVMe",
        "Sequential Read / Write": "Up to 3,500 MB/s Read / 2,100 MB/s Write",
        "NAND & Cache": "3D NAND · Host Memory Buffer (DRAM-less)",
        "Endurance / MTBF": "160 TBW · 1,500,000 Hours MTBF"
      }
    },
    {
      id: "ssd-lexar-1tb",
      category: "storage",
      brand: "LEXAR",
      visualVariant: "nvme-bare",
      name: "Lexar NM620 1TB NVMe",
      subtitle: "M.2 2280 · PCIe 3.0 x4 · 3500/3000 MB/s · TLC",
      price: 3390,
      watts: 6,
      sizeLabel: "1TB M.2",
      busLabel: "PCIe 3.0 x4",
      pcieGen: 3,
      tags: ["1TB", "M.2 2280", "Gen3 x4", "TLC NAND", "500 TBW"],
      exactSpecs: {
        "Capacity & Form": "1 TB · M.2 2280 Single-Sided",
        "Bus Interface": "PCIe 3.0 x4 NVMe 1.4",
        "Sequential Read / Write": "Up to 3,500 MB/s Read / 3,000 MB/s Write",
        "NAND & Cache": "3D TLC NAND · SLC Dynamic Cache + HMB",
        "Endurance / MTBF": "500 TBW · 1,500,000 Hours MTBF"
      }
    },
    {
      id: "ssd-wd-sn580-1tb",
      category: "storage",
      brand: "WD BLUE",
      visualVariant: "nvme-bare",
      name: "WD Blue SN580 1TB NVMe",
      subtitle: "M.2 2280 · PCIe 4.0 x4 · 4150/4150 MB/s · TLC",
      price: 3890,
      watts: 6,
      sizeLabel: "1TB M.2",
      busLabel: "PCIe 4.0 x4",
      pcieGen: 4,
      tags: ["1TB", "M.2 2280", "Gen4 x4", "4150MB/s", "600 TBW"],
      exactSpecs: {
        "Capacity & Form": "1 TB · M.2 2280 Slim Single-Sided",
        "Bus Interface": "PCIe 4.0 x4 NVMe (nCache 4.0)",
        "Sequential Read / Write": "Up to 4,150 MB/s Read / 4,150 MB/s Write",
        "NAND & Cache": "BiCS5 112-Layer 3D TLC · 64MB HMB",
        "Endurance / Warranty": "600 TBW · 5-Year Limited"
      }
    },
    {
      id: "ssd-adata-2tb",
      category: "storage",
      brand: "ADATA",
      visualVariant: "nvme-heatsink",
      name: "ADATA Legend 850 Lite 2TB",
      subtitle: "M.2 2280 · PCIe 4.0 x4 · 5000/4200 MB/s · Heatsink",
      price: 6850,
      watts: 8,
      sizeLabel: "2TB M.2",
      busLabel: "PCIe 4.0 x4",
      pcieGen: 4,
      tags: ["2TB", "M.2 2280", "Gen4 x4", "5000MB/s", "Heatsink"],
      exactSpecs: {
        "Capacity & Form": "2 TB · M.2 2280 w/ Low-Profile Heatsink",
        "Bus Interface": "PCIe 4.0 x4 NVMe 1.4",
        "Sequential Read / Write": "Up to 5,000 MB/s Read / 4,200 MB/s Write",
        "NAND & Cache": "3D NAND · SLC Caching + HMB",
        "Endurance / MTBF": "450 TBW · 1,500,000 Hours MTBF"
      }
    }
  ],
  psu: [
    {
      id: "psu-fsp-450",
      category: "psu",
      brand: "FSP",
      visualVariant: "psu-nonmod",
      name: "FSP HV PRO 85+ 450W",
      subtitle: "450W · 80+ Bronze · DC-DC · Non-Modular",
      price: 2150,
      watts: 0,
      capacity: 450,
      rating: "80+ Bronze",
      modular: "Non-Modular",
      pcieCables: "2x (6+2) Pin PCIe",
      tags: ["450W", "80+ Bronze", "DC-DC", "Non-Modular", "140mm"],
      exactSpecs: {
        "Continuous Output": "450W (+12V Single Rail: 37.5A / 450W)",
        "Efficiency Rating": "80 PLUS Bronze (≥85% @ 50% Load)",
        "Topology & Cabling": "Active PFC + DC-to-DC · Non-Modular Flat",
        "Connectors": "1x 24-Pin, 1x 8-Pin EPS, 2x (6+2) PCIe, 4x SATA",
        "Cooling & Dimensions": "120 mm Hydraulic Bearing · 140 x 150 x 86 mm",
        "Protections": "OCP, OVP, SCP, OPP, OTP"
      }
    },
    {
      id: "psu-msi-550",
      category: "psu",
      brand: "MSI",
      visualVariant: "psu-nonmod",
      name: "MSI MAG A550BN 550W",
      subtitle: "550W · 80+ Bronze · DC-DC · 5-Yr Warranty",
      price: 2790,
      watts: 0,
      capacity: 550,
      rating: "80+ Bronze",
      modular: "Non-Modular",
      pcieCables: "2x (6+2) Pin PCIe",
      tags: ["550W", "80+ Bronze", "DC-DC", "Tier C", "140mm"],
      exactSpecs: {
        "Continuous Output": "550W (+12V Single Rail: 45.5A / 546W)",
        "Efficiency Rating": "80 PLUS Bronze Certified",
        "Topology & Cabling": "DC-to-DC Circuit · Non-Modular Sleeved/Flat",
        "Connectors": "1x 24-Pin, 1x (4+4) EPS, 2x (6+2) PCIe, 5x SATA",
        "Cooling & Dimensions": "120 mm Low-Noise Sleeve Fan · 140 x 150 x 86 mm",
        "Protections": "OCP, OVP, OPP, OTP, SCP · 5-Yr Warranty"
      }
    },
    {
      id: "psu-corsair-650",
      category: "psu",
      brand: "CORSAIR",
      visualVariant: "psu-nonmod",
      name: "Corsair CX650 650W",
      subtitle: "650W · 80+ Bronze · Sleeved · Compact 125mm",
      price: 3490,
      watts: 0,
      capacity: 650,
      rating: "80+ Bronze",
      modular: "Non-Modular",
      pcieCables: "2x (6+2) Pin PCIe",
      tags: ["650W", "80+ Bronze", "DC-DC", "125mm Compact", "Low Noise"],
      exactSpecs: {
        "Continuous Output": "650W (+12V Single Rail: 54A / 648W)",
        "Efficiency Rating": "80 PLUS Bronze (Up to 88% Efficiency)",
        "Topology & Cabling": "LLC Resonant + DC-DC · Non-Modular Black",
        "Connectors": "1x 24-Pin, 1x 8-Pin EPS, 2x (6+2) PCIe, 3x SATA",
        "Cooling & Dimensions": "120 mm Thermally Controlled · 125 x 150 x 86 mm",
        "Protections": "OVP, UVP, SCP, OTP, OPP"
      }
    },
    {
      id: "psu-1stplayer-750",
      category: "psu",
      brand: "1STPLAYER",
      visualVariant: "psu-modular",
      name: "1STPLAYER NGDP 750W ATX 3.1",
      subtitle: "750W · 80+ Gold · Fully Modular · 12V-2x6",
      price: 4950,
      watts: 0,
      capacity: 750,
      rating: "80+ Gold",
      modular: "Fully Modular",
      pcieCables: "12V-2x6 + 2x 8-Pin",
      tags: ["750W", "80+ Gold", "ATX 3.1", "Fully Modular", "12V-2x6"],
      exactSpecs: {
        "Continuous Output": "750W (+12V Single Rail: 62A / 744W)",
        "Efficiency Rating": "80 PLUS Gold & Cybenetics Platinum",
        "Topology & Cabling": "Full-Bridge LLC + DC-DC · Fully Modular Embossed",
        "Connectors": "1x 12V-2x6 (450W), 2x 8-Pin EPS, 2x 8-Pin PCIe",
        "Cooling & Dimensions": "120 mm FDB Zero-RPM Fan · 140 x 150 x 86 mm",
        "Protections": "Japanese 105°C Caps · UVP, OVP, OPP, SCP, OCP, OTP"
      }
    }
  ]
};

// Technical Monochrome Hardware Product SVG Renderer
// Generates realistic, model-accurate top-down component illustrations for every part
window.getPartVisualSVG = function (part) {
  const v = part.visualVariant || part.category;
  const brand = part.brand || "SPEC";

  switch (v) {
    case "amd-am4":
    case "amd-apu": {
      const apuMark =
        v === "amd-apu"
          ? `<rect x="77" y="42" width="20" height="7" fill="none" stroke="currentColor" stroke-width="0.9"/><text x="87" y="47.5" text-anchor="middle" font-size="4.8" fill="currentColor" font-family="JetBrains Mono">VEGA</text>`
          : "";
      return `
        <svg class="part-thumb-svg" viewBox="0 0 120 74" aria-hidden="true">
          <!-- Gold Pin Grid Substrate -->
          <rect x="25" y="7" width="70" height="60" rx="2" class="thumb-pcb" />
          <!-- Corner Pin-1 Triangle -->
          <polygon points="28,58 34,64 28,64" fill="currentColor" />
          <!-- AM4 Square Heatspreader (IHS) -->
          <rect x="31" y="13" width="58" height="48" rx="3" class="thumb-ihs" />
          <rect x="35" y="17" width="50" height="40" rx="1.5" class="thumb-detail" />
          <text x="40" y="27" class="thumb-brand">${brand} RYZEN</text>
          <text x="40" y="36" class="thumb-sub">${part.socket} · ${part.cores}</text>
          <text x="40" y="52" class="thumb-micro">${part.boost}</text>
          ${apuMark}
        </svg>`;
    }

    case "amd-am5":
      return `
        <svg class="part-thumb-svg" viewBox="0 0 120 74" aria-hidden="true">
          <rect x="25" y="7" width="70" height="60" rx="2" class="thumb-pcb" />
          <!-- AM5 Octopus Cutout IHS -->
          <path d="M37,13 H50 V17 H55 V13 H65 V17 H70 V13 H83 V24 H79 V31 H83 V43 H79 V50 H83 V61 H70 V57 H65 V61 H55 V57 H50 V61 H37 V50 H41 V43 H37 V31 H41 V24 H37 Z" class="thumb-ihs" />
          <!-- SMD Capacitors around perimeter -->
          <rect x="51" y="14" width="3" height="2" fill="currentColor" />
          <rect x="66" y="14" width="3" height="2" fill="currentColor" />
          <rect x="51" y="58" width="3" height="2" fill="currentColor" />
          <rect x="66" y="58" width="3" height="2" fill="currentColor" />
          <text x="60" y="34" text-anchor="middle" class="thumb-brand">RYZEN 7000</text>
          <text x="60" y="43" text-anchor="middle" class="thumb-sub">AM5 · ${part.boost}</text>
        </svg>`;

    case "intel-lga1700":
      return `
        <svg class="part-thumb-svg" viewBox="0 0 120 74" aria-hidden="true">
          <!-- Rectangular Alder Lake LGA1700 Substrate -->
          <rect x="30" y="5" width="60" height="64" rx="2" class="thumb-pcb" />
          <!-- Keying Notches -->
          <circle cx="30" cy="24" r="2.2" class="thumb-cutout" />
          <circle cx="90" cy="24" r="2.2" class="thumb-cutout" />
          <!-- Rectangular Elongated IHS -->
          <rect x="36" y="11" width="48" height="52" rx="2.5" class="thumb-ihs" />
          <rect x="34" y="29" width="52" height="16" rx="1" class="thumb-ihs" />
          <text x="60" y="27" text-anchor="middle" class="thumb-brand">INTEL CORE</text>
          <text x="60" y="37" text-anchor="middle" class="thumb-sub">${part.cores}</text>
          <text x="60" y="54" text-anchor="middle" class="thumb-micro">LGA1700 · ${part.boost}</text>
        </svg>`;

    case "mobo-4dimm-wifi":
    case "mobo-2dimm":
    case "mobo-2dimm-heatsink": {
      const has4Dimm = v === "mobo-4dimm-wifi";
      const bigVrm = v !== "mobo-2dimm";
      return `
        <svg class="part-thumb-svg" viewBox="0 0 120 74" aria-hidden="true">
          <rect x="22" y="5" width="76" height="64" rx="1.5" class="thumb-pcb" />
          <!-- Rear I/O + VRM Heatsink -->
          <rect x="25" y="8" width="${bigVrm ? 12 : 7}" height="28" class="thumb-ihs" />
          ${bigVrm ? `<rect x="39" y="8" width="22" height="7" class="thumb-ihs" />` : ""}
          <!-- CPU Socket -->
          <rect x="42" y="18" width="20" height="20" class="thumb-detail" />
          <circle cx="52" cy="28" r="5" class="thumb-detail" />
          <!-- DIMM Slots -->
          <line x1="69" y1="11" x2="69" y2="39" class="thumb-trace-bold" />
          <line x1="73" y1="11" x2="73" y2="39" class="thumb-trace-bold" />
          ${has4Dimm ? `<line x1="77" y1="11" x2="77" y2="39" class="thumb-trace-bold" /><line x1="81" y1="11" x2="81" y2="39" class="thumb-trace-bold" />` : ""}
          <!-- M.2 Slot + PCIe x16 -->
          <rect x="38" y="42" width="28" height="4.5" class="thumb-ihs" />
          <line x1="28" y1="51" x2="82" y2="51" class="thumb-trace-bold" />
          <line x1="28" y1="60" x2="54" y2="60" class="thumb-detail" />
          <!-- Chipset Heatsink -->
          <rect x="72" y="52" width="19" height="13" class="thumb-ihs" />
          <text x="81.5" y="60.5" text-anchor="middle" class="thumb-micro">${part.socket}</text>
        </svg>`;
    }

    case "ram-dual":
    case "ram-single": {
      const isDual = v === "ram-dual";
      return `
        <svg class="part-thumb-svg" viewBox="0 0 120 74" aria-hidden="true">
          ${
            isDual
              ? `
            <g transform="translate(0, -10)">
              <rect x="12" y="24" width="96" height="18" rx="1" class="thumb-ihs" />
              <line x1="16" y1="43" x2="56" y2="43" class="thumb-pins" />
              <line x1="62" y1="43" x2="104" y2="43" class="thumb-pins" />
              <text x="20" y="35.5" class="thumb-micro">${brand} · ${part.ramType}</text>
            </g>`
              : ""
          }
          <g transform="translate(0, ${isDual ? "12" : "1"})">
            <rect x="12" y="24" width="96" height="19" rx="1" class="thumb-ihs" />
            <polygon points="18,24 26,29 94,29 102,24" class="thumb-detail" />
            <line x1="16" y1="44" x2="56" y2="44" class="thumb-pins" />
            <line x1="62" y1="44" x2="104" y2="44" class="thumb-pins" />
            <text x="20" y="37" class="thumb-brand">${part.capacityLabel}</text>
            <text x="100" y="37" text-anchor="end" class="thumb-micro">${part.ramType}</text>
          </g>
        </svg>`;
    }

    case "gpu-singlefan":
      return `
        <svg class="part-thumb-svg" viewBox="0 0 120 74" aria-hidden="true">
          <line x1="26" y1="10" x2="26" y2="65" class="thumb-trace-bold" />
          <rect x="26" y="15" width="66" height="44" rx="3" class="thumb-pcb" />
          <rect x="34" y="59" width="28" height="3.5" class="thumb-pins-box" />
          <circle cx="59" cy="37" r="17" class="thumb-ihs" />
          <circle cx="59" cy="37" r="5" class="thumb-detail" />
          <line x1="59" y1="21" x2="59" y2="31" class="thumb-detail" />
          <line x1="59" y1="43" x2="59" y2="53" class="thumb-detail" />
          <line x1="43" y1="37" x2="53" y2="37" class="thumb-detail" />
          <line x1="65" y1="37" x2="75" y2="37" class="thumb-detail" />
          <text x="88" y="24" text-anchor="end" class="thumb-micro">ITX</text>
        </svg>`;

    case "gpu-triplefan":
      return `
        <svg class="part-thumb-svg" viewBox="0 0 120 74" aria-hidden="true">
          <line x1="10" y1="11" x2="10" y2="64" class="thumb-trace-bold" />
          <rect x="10" y="16" width="102" height="42" rx="2.5" class="thumb-pcb" />
          <rect x="18" y="58" width="34" height="3.5" class="thumb-pins-box" />
          <circle cx="29" cy="37" r="13.5" class="thumb-ihs" />
          <circle cx="29" cy="37" r="4" class="thumb-detail" />
          <circle cx="61" cy="37" r="13.5" class="thumb-ihs" />
          <circle cx="61" cy="37" r="4" class="thumb-detail" />
          <circle cx="93" cy="37" r="13.5" class="thumb-ihs" />
          <circle cx="93" cy="37" r="4" class="thumb-detail" />
          <text x="108" y="13" text-anchor="end" class="thumb-micro">${part.lengthMM}MM · 3X FAN</text>
        </svg>`;

    case "gpu-dualfan":
    default:
      if (part.category === "gpu") {
        return `
          <svg class="part-thumb-svg" viewBox="0 0 120 74" aria-hidden="true">
            <line x1="15" y1="11" x2="15" y2="64" class="thumb-trace-bold" />
            <rect x="15" y="15" width="88" height="44" rx="2.5" class="thumb-pcb" />
            <rect x="23" y="59" width="32" height="3.5" class="thumb-pins-box" />
            <circle cx="40" cy="37" r="15.5" class="thumb-ihs" />
            <circle cx="40" cy="37" r="4.5" class="thumb-detail" />
            <circle cx="78" cy="37" r="15.5" class="thumb-ihs" />
            <circle cx="78" cy="37" r="4.5" class="thumb-detail" />
            <text x="101" y="12" text-anchor="end" class="thumb-micro">${part.lengthMM}MM · ${part.vram}</text>
          </svg>`;
      }
      break;
  }

  if (part.category === "storage") {
    const hasSink = v === "nvme-heatsink";
    return `
      <svg class="part-thumb-svg" viewBox="0 0 120 74" aria-hidden="true">
        <!-- M.2 2280 Stick -->
        <path d="M12,24 H104 V33 A4,4 0 0 0 104,41 V50 H12 Z" class="thumb-pcb" />
        <!-- M-Key Gold Edge Pins -->
        <line x1="12" y1="27" x2="12" y2="37" class="thumb-pins" />
        <line x1="12" y1="41" x2="12" y2="48" class="thumb-pins" />
        ${
          hasSink
            ? `<rect x="18" y="26" width="80" height="22" class="thumb-ihs" />
               <line x1="22" y1="31" x2="94" y2="31" class="thumb-detail" />
               <line x1="22" y1="43" x2="94" y2="43" class="thumb-detail" />
               <text x="58" y="39" text-anchor="middle" class="thumb-brand">${brand} ${part.tags[0]}</text>`
            : `<rect x="20" y="28" width="16" height="18" class="thumb-ihs" />
               <rect x="42" y="28" width="24" height="18" class="thumb-ihs" />
               <rect x="70" y="28" width="24" height="18" class="thumb-ihs" />
               <text x="28" y="39" text-anchor="middle" class="thumb-micro">CTRL</text>
               <text x="54" y="39" text-anchor="middle" class="thumb-micro">NAND</text>
               <text x="82" y="39" text-anchor="middle" class="thumb-micro">${part.tags[0]}</text>`
        }
        <text x="60" y="62" text-anchor="middle" class="thumb-sub">M.2 2280 · ${part.busLabel}</text>
      </svg>`;
  }

  // PSU Visual (Modular vs Non-Modular)
  const isMod = v === "psu-modular";
  return `
    <svg class="part-thumb-svg" viewBox="0 0 120 74" aria-hidden="true">
      <rect x="18" y="9" width="84" height="56" rx="2" class="thumb-pcb" />
      <!-- 120mm Fan Grill -->
      <circle cx="46" cy="37" r="21" class="thumb-ihs" />
      <circle cx="46" cy="37" r="14" class="thumb-detail" />
      <circle cx="46" cy="37" r="6" class="thumb-ihs" />
      <line x1="31" y1="22" x2="61" y2="52" class="thumb-detail" />
      <line x1="61" y1="22" x2="31" y2="52" class="thumb-detail" />
      <!-- Rating & Modular Connectors -->
      <rect x="72" y="15" width="25" height="16" class="thumb-ihs" />
      <text x="84.5" y="25" text-anchor="middle" class="thumb-brand">${part.capacity}W</text>
      ${
        isMod
          ? `<rect x="73" y="36" width="10" height="7" class="thumb-detail" />
             <rect x="86" y="36" width="10" height="7" class="thumb-detail" />
             <rect x="73" y="46" width="10" height="7" class="thumb-detail" />
             <rect x="86" y="46" width="10" height="7" class="thumb-detail" />
             <text x="84.5" y="61" text-anchor="middle" class="thumb-micro">MODULAR</text>`
          : `<path d="M97,46 Q109,46 111,56" fill="none" stroke="currentColor" stroke-width="2.2" />
             <text x="84.5" y="50" text-anchor="middle" class="thumb-micro">${part.rating.replace("80+ ", "")}</text>`
      }
    </svg>`;
};

window.RIG_CATEGORIES = [
  { key: "cpu", label: "CPU", code: "01" },
  { key: "motherboard", label: "Motherboard", code: "02" },
  { key: "ram", label: "RAM", code: "03" },
  { key: "gpu", label: "GPU", code: "04" },
  { key: "storage", label: "Storage", code: "05" },
  { key: "psu", label: "PSU", code: "06" }
];
