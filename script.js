// 1. PRODUCTS DATA
const products = [
  {
    name: "Kubota Harvester DC70 Pro PH",
    category: "Combined Harvesters",
    brand: "Kubota",
    image: "img/Combinehavesters/dc70pro-ph.png",
    specs: {
      "Dimension":[
        "Overall length | (mm) |4800",
        "Overall width | (mm) | 2295", 
        "Overall height | (mm) | 2830",
        "Weight | (kg) | 3090"
      ],
      "Engine": [
        "Model | | Kubota V2403-M-DI-TE-CS2T",
        "Type | | Water-cooled 4-cycled 4-cylinder vertical diesel engine (with turbo charger)",
        "Total displacement | (L) | 2.434",
        "Output / Rotation speed| (Kw[PS]/rpm) | 50.7 kW [69.0 PS] / 2700",
        "Fuel tank capacity | (L) | 85",
        "Battery | (V) | 12"
      ],
      "Harvesting & Capacity": [
        "Harvesting Capacity | 	(ha/hr) | 	0.3 – 0.62 for Rice"
      ],
      "Traveling System": [
        "Crawler | 	Width x Ground contact length 	(mm)| 500 x 1700",
        " |	Center distance | 	1250",
        "	|Average ground pressure 	(kPa[kgf/cm²]) | ",
        "	|Minimum ground clearance (mm)| 325",
        "Speed shift system | | HST 3-Range (3F/3R)",
        "Travel speed | 	Forward (m/s) | Low: 0 – 0.97 Middle: 0 – 1.37 High: 0 – 1.85",
        " |	Backward| ",
        "Turning System | | Clutch & Break"
      ],
      "Reaper Section": [
        "Reel | 	Diameter x Width (mm) |  	900 x 1903",
        " |Up / down control | 	Hydraulic system",
        "Cutting width (Distance between the top of divider) | (mm) |",
        "Gathering length | (mm) | 2075",
        "Clutter Bar length | (mm) | 1980"
      ],
      "Thresher Section": [
        "Threshing system | |	(rpm)",
        "Threshing Cylinder | Diameter x Width | (mm)",
        " | 	Revolutions | ",
        "Concave area | | (m²)",
        "Sorting system | | "
      ],
      "Hopper": [
        "Capacity | L | 500",
        "Take-out System | | 	2 / Bagging"
      ],
    }
  },
  {
    name: "Kubota Harvester DC93 Pro PH",
    category: "Combined Harvesters",
    brand: "Kubota",
    image: "img/Combinehavesters/dc93pro-ph.png",
    specs: {
      "Dimension":[
        "Overall length | (mm) | 	5430",
        "Overall width | 	(mm) | 	2422",
        "Overall height | (mm) | 	2830",
        "Weight | (kg) | 	3775"
      ],
      "Engine": [
        "Model | | V3800DI-TE2-CT3",
        "Total displacement | (L) | 3.769",
        "Output / Rotation speed | (Kw[PS]/rpm) | 	69.9 [94.6] [93.3] / 2600",
        "Fuel tank capacity | (L) | 120",
        "Battery | v |"
      ],
      "Travel Section": [
        "Crawler | 	Crawler width (mm) | 	550",
        " | Crawler ground contact length | 	1890",
        " | 	Tread |1280",
        " | 	Average ground pressure (kPa) | 17.8 ",
        " | Minimum ground clearance 	(mm) | 330",
        " Speed shift system |  | HST(45cc/rev)",
        " Travel speed| Travel speed Forward 	L (m/s) | 0.86",
        " | Travel speed |	Backward 	M (m/s) | 1.36",
        " Turning System | Travel speed 	H (m/s) | 	2.1"
      ],
      "Thresher Section": [
        "Threshing Bar Diameter x Width | (mm) | 620 x 1960",
        "No. of concave | | 6",
        "Chaffer sieve Width x Length | (mm) | 840 x 1500"
      ],
      "Hopper": [
        "Capacity | (kg/L) | 310 / 600",
        "Take-out System | | 	3 / Bagging",
        "Sorting system | | Oscillating, 3 way air stream cleaning system"
      ],
      "Harvesting & Capacity": [
        "Cutting Width | mm | 2,180",
        "Grain Tank Capacity | L | 1,500"
      ]
    }
  },
  {
    name: "Kubota Harvester DCX100-PH",
    category: "Combined Harvesters",
    brand: "Kubota",
    image: "img/Combinehavesters/dcx100-ph.png",
    specs: {
      "Engine": [
        "Model | | 	V3800DI-TIE-CT4",
        "Type | Water-cooled 4-cycle 4-cylinder vertical diesel engine (with turbocharger) | ",
        "Total displacement | (L[cc]) | 3.769 (3769)",
        "Power Output / Rotation speed | [kW{PS}(HP)/rpm] | 73.3{99.7}(98.3)/2600",
        "Fuel tank capacity | (L) | 140",
        "Battery |(V/Ah) | 12/100"
      ],
      "Dimension": [
        "Overall length | (mm) | 	5175",
        "Overall width | 	(mm) | 2540 ",
        "Overall height | (mm) | 	3000",
        "Machine Weight | (kg) | 4010"
      ],
      "Travel Section": [
        "Crawler | Crawler width (mm) | 	550",
        " | Crawler ground contact length (mm) | 1909",
        " | Average ground pressure 	(kPa) | 	18.7",
        " Minimum ground clearance | (mm) | 	345",
        "Traveling speed | Forward / Reverse Lodge [L] (m/s) | 1.11",
        " | Work [M] (m/s) | 	1.75 ",
        " | Road [H] (m/s) | 	2.48",
        "Gearshift system | Hydraulic motor (HST) | ",
        " No. of gears | 	Step-less forward and reverse (3-step range gear shift each for forward and reverse) | ",
        "Turning System | Brake-turn system | "
      ],
      "Reaper Section": [
        "Cutting width | (mm) | 	2300",
        "Blade width | (mm) | 2200",
        "Reaping height range | (mm) | 23 to 943 (cutting blade edge)",
        "Rotation diameter/No. of tine bar | (mm/pcs) | 900/5",
        "Gearshift system | Constant rotation (2-step transmission)|",
      ],
      "Thresher Section":[
        "Threshing system | | 	Axial flow system (threshing tooth system)",
        "Sorting system | |Oscillation / air flow selection (variable two-row chaff)",
        "Threshing drum | Diameter x width 	(mm) | 	620 x 1960",
        " | Rotation speed 	(rpm) | 	553",
        " | Threshing tooth type 	Tooth | "
      ],
      "Hopper":[
        "Grain outlet (Hopper) | Capacity (L) | 	550",
        " | Extraction system | 	2/Bagging",
        " Other components | Alarm device | Coolant temperature, electrical charge, oill, grain full, grain auger clogged, fuel, reverse fan, engine load"
      ],
    }
  },
  {
    name: "Kubota Tractor L3228",
    category: "Tractors",
    brand: "Kubota",
    image: "img/Tractors/L3228.png",
    specs: {
      "Drive System": [
        "Drive Type | 4WD"
      ],
      "Engine": [
        "Model | D1803",
        "Type | Direct injection, Vertical, Water-Cooled, 4-cycle diesel",
        "No. of cylinder | 3",
        "Bore and stroke | mm | 87 × 102.4",
        "Total displacement | L | 1.826",
        "Engine gross power* | kW (HP / PS) | 23.5 (31.5 / 32.0)",
        "Engine net power* | kW (HP / PS) | 22.4 (30.0 / 30.5)",
        "Power Drive Shaft (PTO Shaft)* | kW (HP / PS) | 20.4 (27.4 / 27.8)",
        "Rated revolution | rpm | 2700",
        "Maximum torque | N-m | 101.1",
        "Battery | 12 V 52 Ah",
        "Fuel | Diesel (Supports B7, B10, and B20 Diesel Fuel)",
        "Fuel tank | L | 40",
        "Engine crankcase (with filter) | L | 5.7",
        "Engine coolant | L | 6"
      ],
      "Dimension": [
        "Overall length | mm | 2840",
        "Overall width | mm | 1410",
        "Overall height | mm | 2210",
        "Wheelbase | mm | 1610",
        "Minimum ground clearance | mm | 345",
        "Weight | kg | 1240"
      ],
      "Traveling System": [
        "Transmission | Gear shift, 8 forward and 4 reverse",
        "Clutch | Dry single plate",
        "Brake | Wet disc type"
      ],
      "Hydraulic Unit": [
        "3-point hitch | Category I",
        "Max. lift capacity at lift point | kg | 906"
      ],
      "Power Take Off Shaft (PTO)": [
        "Rear PTO speed | rpm | 540 / 540E"
      ]
    }
  },
  {
    name: "Kubota Tractor L4028",
    category: "Tractors",
    brand: "Kubota",
    image: "img/Tractors/L4028.png",
    specs: {
      "Drive System": [
        "Drive Type | 4WD"
      ],
      "Engine": [
        "Engine Power | HP | 40 HP Diesel",
        "Model| | D1803",
        "Type | | Direct injection, Vertical, Water-Cooled, 4-cycle diesel",
        "No. of cylinder| | 3",
        "Bore and stroke | 	mm | 87 × 102.4 ",
        "Total displacement | L | 	1.826",
        "Engine gross power | kW (HP / PS) | 29.5 (39.6 / 40.1)",
        "Engine net power | kW (HP / PS) | 28.3 (38.0 / 38.5)",
        "Power Drive Shaft (PTO Shaft) | kW (HP / PS) | 24.2(32.5 / 32.9)",
        "Rated revolution | rpm | 2700",
        "Maximum torque | N-m | 124.5",
        "Battery | | 12 V 52 Ah",
        "Fuel | | Diesel (Supports B7, B10 and B20 Diesel Fuel)",
        "Fuel tank | L | 40",
        "Engine crankcase (with filter) | L |5.7",
        "Engine coolant | L | 6",
        "Transmission case | L |28.5"
      ],
      "Traveling System": [
        "Tire | Front | 8 – 16",
        "Tire | Rear | 12.4 – 24",
        "Steering | |Integral type power steering",
        "Transmission | |Gear shift, 8 forward and 8 reverse",
        "Brake | | Wet disk type",
        "Min. turning radius (with brake) | m | 2.5",
        "Clutch | | Dry type single stage"
      ],
      "Dimension": [
        "Overall length (without 3p) | mm | 2920",
        "Overall width | mm | 1422",
        "Overall height (w/ ROPS) | mm | 2035",
        "Wheel base | mm | 1610",
        "Min. ground clearance | mm | 355",
        "Tread | Front mm | 1080",
        "Tread | Rear mm | 1120",
        "Weight | kg | 1277"
      ],
      "Hydaulic Unit": [
        "Hydraulic control system | |Position control",
        "Pump capacity | L / min | 	23.9",
        "System pressure | 	MPa (kgf / cm) | 	16.2",
        "3-point hitch | | Category 1",
        "At lift points | kg | 906",
        "24 in. (610 mm) behind lift points | kg | 	651"
      ],
      "Power Take Off Shaft (PTO)": [
        "Rear PTO | | SAE 1-3 /8, 6-splines",
        "PTO / Engine speed | rpm | 540/2376, 750/2596"
      ],
    }
  },
  {
    name: "Kubota Tractor L5228",
    category: "Tractors",
    brand: "Kubota",
    image: "img/Tractors/L5228.png",
    specs: {
      "Drive System": ["Drive Type | 4WD"],
      "Engine": ["Engine Power | HP | 52 HP Diesel"]
    }
  },
  {
    name: "Kubota Tractor M108s",
    category: "Tractors",
    brand: "Kubota",
    image: "img/Tractors/M108s.png",
    specs: {
      "Drive System": ["Drive Type | 4WD"],
      "Engine": ["Engine Power | HP | 108 HP Turbo Diesel"],
      "Traveling System": ["Transmission | 32F / 32R"]
    }
  },
  {
    name: "Kubota Tractor M7040",
    category: "Tractors",
    brand: "Kubota",
    image: "img/Tractors/M7040.png",
    specs: {
      "Drive System": ["Drive Type | 4WD"],
      "Engine": ["Engine Power | HP | 108 HP Turbo Diesel"],
      "Traveling System": ["Transmission | 32F / 32R"]
    }
  },
  {
    name: "Kubota Tractor M9540",
    category: "Tractors",
    brand: "Kubota",
    image: "img/Tractors/M9540.png",
    specs: {
      "Drive System": ["Drive Type | 4WD"],
      "Engine": ["Engine Power | HP | 95 HP Turbo Diesel"]
    }
  },
  {
    name: "Kubota Tractor MU5702",
    category: "Tractors",
    brand: "Kubota",
    image: "img/Tractors/MU5702.png",
    specs: {
      "Drive System": ["Drive Type | 4WD"],
      "Engine": ["Engine Power | HP | 57 HP Diesel"]
    }
  },
  {
    name: "NC-Plus X Special",
    category: "Power Tillers",
    brand: "Kubota",
    image: "img/Powertiller/NC-PLUSX.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  // 2. PRODUCTS DATA IMPLEMENTS
  {
    name: "Kubota Implement CP200F",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/cp200f.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement DH225E – Disc Harrow",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/DH225E.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement DH226E – Disc Harrow",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/DH226E.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement DH245-6F – Disc Harrow",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/DH245-6F.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement DH266JW – Disc Harrow",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/DH266JW.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement DP224E-HP2 – Disc Plow",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/DP224E-HP2 - Disc Plow.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement DP224F-HP2 – Disc Plow",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/DP224F-HP2.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement DP263J – Disc Plow",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/DP263J.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement DP264L – Disc Plow",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/DP264L.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement KRX166 – Rotary Tiller",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/KRX166.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement KRX176 – Rotary Tiller",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/KRX176.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement KRX194 – Rotary Tiller",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/KRX194.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement MS360 – Maize (Corn) Seeder",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/MS360-corn-seader.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement RH241 – Rotary Harrow",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/RH241.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement RM220 – Rotary Tiller",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/RM220.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement RX220GA – Rotary Tiller",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/RX200GA.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement SGB470 – Sugarcane Grabber",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/SGB470.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement SP420 – Sugarcane Planter",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/SP420-SUGARCANE.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement SP920 – Sugarcane Planter",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/SP920-sugarcane-planter.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement SX135 – Rotary Slasher",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/SX135.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement SX145 – Rotary Slasher",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/SX145-slasher.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement HB136 – Hay Baler",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/HB136 – Hay Baler.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement FD203G-Front Dozer",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/FD203G-Front Dozer.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
  {
    name: "Kubota Implement FD206J-Front Dozer",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/FD206J-Front Dozer.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
    {
    name: "Kubota Implement CH70 Corn Header",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/CH70.png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },
    {
    name: "Kubota Implement CH70 (93) Corn Header",
    category: "Implements",
    brand: "Kubota",
    image: "img/implements/CH70-(93).png",
    specs: {
      "General Information": ["Availability | Makipag-ugnayan sa aming branch para sa kumpletong specifications."]
    }
  },

  // 3. PRODUCTS DATA TRANSPLANTERS
  {
    name: "Kubota KW4 Rice Transplanters",
    category: "Transplanters",
    brand: "Kubota",
    image: "img/Transplanters/kw4.png",
    desc: "Walk-behind 4-row rice transplanter.",
    specs: {
      "Planting System": [
        "Number of Rows | Rows | 4",
        "Operation Type | Walk-Behind"
      ]
    }
  },
  {
    name: "Kubota KW6 Rice Transplanters",
    category: "Transplanters",
    brand: "Kubota",
    image: "img/Transplanters/kw6.png",
    desc: "Walk-behind 6-row rice transplanter.",
    specs: {
      "Planting System": [
        "Number of Rows | Rows | 6",
        "Operation Type | Walk-Behind"
      ]
    }
  },
  {
    name: "Kubota SPV-6CMD",
    category: "Transplanters",
    brand: "Kubota",
    image: "img/Transplanters/SPV-6CMD.png",
    desc: "Riding-type 6-row rice transplanter.",
    specs: {
      "Planting System": [
        "Number of Rows | Rows | 6",
        "Operation Type | Riding-Type"
      ]
    }
  },
  {
    name: "Kubota SRK610PH",
    category: "Transplanters",
    brand: "Kubota",
    image: "img/Transplanters/SRK610PH.png",
    desc: "Riding-type 6-row rice transplanter.",
    specs: {
      "Planting System": [
        "Number of Rows | Rows | 6",
        "Operation Type | Riding-Type"
      ]
    }
  },
  {
    name: "Kubota SRK800PH",
    category: "Transplanters",
    brand: "Kubota",
    image: "img/Transplanters/SRK800PH.png",
    desc: "Heavy-duty 8-row riding-type rice transplanter.",
    specs: {
      "Planting System": [
        "Number of Rows | Rows | 8",
        "Operation Type | Riding-Type"
      ]
    }
  },
  // 4. PRODUCTS DATA DIESEL ENGINES
  {
    name: "RK-70S",
    category: "Diesel Engines",
    brand: "Kubota",
    image: "img/dieselengines/RK-70S.png",
    desc: "Matipid at maaasahang Kubota horizontal diesel engine.",
    specs: {
      "Engine": ["Model | RK-70S", "Status | Makipag-ugnayan sa aming branch para sa buong specs sheet."]
    }
  },
  {
    name: "RK80-1S",
    category: "Diesel Engines",
    brand: "Kubota",
    image: "img/dieselengines/RK80-1S.png",
    desc: "Matipid at maaasahang Kubota horizontal diesel engine.",
    specs: {
      "Engine": ["Model | RK80-1S", "Status | Makipag-ugnayan sa aming branch para sa buong specs sheet."]
    }
  },
  {
    name: "RK95-1S",
    category: "Diesel Engines",
    brand: "Kubota",
    image: "img/dieselengines/RK95-1S.png",
    desc: "Matipid at maaasahang Kubota horizontal diesel engine.",
    specs: {
      "Engine": ["Model | RK95-1S", "Status | Makipag-ugnayan sa aming branch para sa buong specs sheet."]
    }
  },
  {
    name: "ZR140-DI",
    category: "Diesel Engines",
    brand: "Kubota",
    image: "img/dieselengines/ZR140-DI.png",
    desc: "Direct injection Kubota diesel engine para sa mabibigat na gamit.",
    specs: {
      "Engine": ["Model | ZR140-DI", "Status | Makipag-ugnayan sa aming branch para sa buong specs sheet."]
    }
  },
  {
    name: "ZT100-DI",
    category: "Diesel Engines",
    brand: "Kubota",
    image: "img/dieselengines/ZT100-DI.png",
    desc: "Direct injection Kubota diesel engine para sa agrikultura.",
    specs: {
      "Engine": ["Model | ZT100-DI", "Status | Makipag-ugnayan sa aming branch para sa buong specs sheet."]
    }
  },
  {
    name: "ZT125-DI",
    category: "Diesel Engines",
    brand: "Kubota",
    image: "img/dieselengines/ZT125-DI.png",
    desc: "Direct injection Kubota diesel engine para sa agrikultura.",
    specs: {
      "Engine": ["Model | ZT125-DI", "Status | Makipag-ugnayan sa aming branch para sa buong specs sheet."]
    }
  },
  {
    name: "ZT155-DI",
    category: "Diesel Engines",
    brand: "Kubota",
    image: "img/dieselengines/ZT155-DI.png",
    desc: "Direct injection Kubota diesel engine para sa agrikultura.",
    specs: {
      "Engine": ["Model | ZT155-DI", "Status | Makipag-ugnayan sa aming branch para sa buong specs sheet."]
    }
  },
  {
    name: "ZT180-PLUS",
    category: "Diesel Engines",
    brand: "Kubota",
    image: "img/dieselengines/ZT180-PLUS.png",
    desc: "High-output Kubota diesel engine para sa heavy-duty applications.",
    specs: {
      "Engine": ["Model | ZT180-PLUS", "Status | Makipag-ugnayan sa aming branch para sa buong specs sheet."]
    }
  },
  // 5. PRODUCTS DATA Drones
  {
    name: "DJI Agras T20P",
    category: "Agricultural Drones",
    brand: "Kubota",
    image: "img/drones/T20P.png",
    desc: "Smart agricultural spraying at spreading drone para sa modernong pagsasaka.",
    specs: {
      "Drone Specifications": ["Model | T20P", "Status | Makipag-ugnayan sa aming branch para sa buong specs sheet."]
    }
  },
  {
    name: "DJI Agras T30-2",
    category: "Agricultural Drones",
    brand: "Kubota",
    image: "img/drones/T30-2.png",
    desc: "High-capacity agricultural spraying drone para sa malalawak na taniman.",
    specs: {
    "Drone Specifications": ["Model | T30-2", "Status | Makipag-ugnayan sa aming branch para sa buong specs sheet."]
    }
  },
{
    name: "DJI Agras T40",
    category: "Agricultural Drones",
    brand: "Kubota",
    image: "img/drones/T40.png",
    desc: "Heavy-payload agricultural drone para sa mabilisang spraying at spreading.",
    specs: {
    "Drone Specifications": ["Model | T40", "Status | Makipag-ugnayan sa aming branch para sa buong specs sheet."]
  }
},
  // 6. PRODUCTS DATA Triwheelers
{
    name: "Bajaj RE Standard",
    category: "Triwheelers",
    brand: "BAJAJ",
    image: "img/Triwheelers/bajaj-re-standard.png",
    desc: "",
    specs: {
    "Specifications": [""]
  }
},
{
    name: "Bajaj Maxima",
    category: "Triwheelers",
    brand: "BAJAJ",
    image: "img/Triwheelers/bajaj-maxima.png",
    desc: "",
    specs: {
    "Specifications": [""]
  }
},
{
    name: "Bajaj Cargo",
    category: "Triwheelers",
    brand: "BAJAJ",
    image: "img/Triwheelers/bajaj-cargo.png",
    desc: "",
    specs: {
    "Specifications": [""]
  }
},
{
    name: "Honda Click 125",
    category: "Motorcycles & Vehicles",
    brand: "Honda",
    image: "img/hondaclick125.png",
    desc: "Matipid sa gasolina at maaasahang motorsiklo.",
    specs: {
      "Engine": [
      "Displacement | cc | 125",
      "Cooling System | Liquid-Cooled",
      "Fuel System | PGM-FI"
      ],
      "Transmission": ["Transmission Type | Automatic (V-Matic)"]
    }
}


];

// 2. BRANCHES DATA
const branchList = [
  { name: "Cauayan Branch", province: "Isabela", address: "Maharlika Highway, Cauayan City, Isabela", contact: "(078) 652-2214" },
  { name: "Santiago Branch", province: "Isabela", address: "Maharlika Highway, Santiago City, Isabela", contact: "(078) 305-1234" },
  { name: "Alicia Branch", province: "Isabela", address: "Maharlika Highway, Alicia, Isabela", contact: "(078) 323-2885" },
  { name: "Ilagan Branch", province: "Isabela", address: "Ilagan City, Isabela", contact: "(078) 624-5678" },
  { name: "Roxas Branch", province: "Isabela", address: "Maharlika Highway, Brgy.Bantug, Roxas, Isabela", contact: "(078) 642-0191" },
  { name: "Tumauini Branch", province: "Isabela", address: "Maharlika Highway, Tumauini, Isabela", contact: "(078)" },
  { name: "Gattaran Branch", province: "Cagayan", address: "Maharlika Highway, Gattaran, Cagayan", contact: "(078)" },
  { name: "Camalaniugan Branch", province: "Cagayan", address: "Maharlika Highway, Camalaniugan, Cagayan", contact: "(078)" },
  { name: "Aparri Branch", province: "Cagayan", address: "Maharlika Highway, Aparri, Cagayan", contact: "(078)" },
  { name: "Abulug Branch", province: "Cagayan", address: "Maharlika Highway, Abulug, Cagayan", contact: "(078)" },
  { name: "Gonzaga Branch", province: "Cagayan", address: "Maharlika Highway, Gonzaga, Cagayan", contact: "(078)" },
  { name: "Sta. Ana Branch", province: "Cagayan", address: "Maharlika Highway, Sta. Ana, Cagayan", contact: "(078)" },
  { name: "Tuguegarao Branch", province: "Cagayan", address: "Tuguegarao City, Cagayan", contact: "(078) 844-1122" },
  { name: "Solano Branch", province: "Nueva Vizcaya", address: "Solano, Nueva Vizcaya", contact: "(078)" },
  { name: "Maddela Branch", province: "Quirino Province", address: "Maddela, Quirino", contact: "(078)" },
  { name: "Maria Aurora Branch", province: "Aurora Province", address: "Maria. Aurora, Aurora Province", contact: "(078)" },
  { name: "Flora Branch", province: "CAR", address: "Flora, CAR", contact: "(078)" },
  { name: "Lagawe Branch", province: "CAR", address: "Lagawe, CAR", contact: "(078)" },
  { name: "Alfonsolista Branch", province: "CAR", address: "Sta. Maria, Alfonsolista, Ifugao, CAR", contact: "(078)" },
  { name: "Tarlac Branch", province: "Central Luzon", address: "Tarlac, Central Luzon", contact: "(078)" },
  { name: "Launion Branch", province: "Launion", address: "Bauang, Launion, Central Luzon", contact: "(078)" },
];

// 3. DISPLAY PRODUCTS (SAFE DOM)
function displayProducts(list) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = "";
  grid.dataset.page = "1";

  list.forEach(function (item) {
    const card = document.createElement("div");
    card.className = "card";

    const topDiv = document.createElement("div");

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.className = "card-img";
    img.title = "I-click para makita ang specs";
    img.addEventListener("click", function () {
      openSpecsModal(item);
    });

    const body = document.createElement("div");
    body.className = "card-body";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = item.category;

    const title = document.createElement("h3");
    title.textContent = item.name;
    title.style.cursor = "pointer";
    title.addEventListener("click", function () {
      openSpecsModal(item);
    });

    const desc = document.createElement("p");
    desc.textContent = item.desc;

    body.appendChild(badge);
    body.appendChild(title);
    body.appendChild(desc);
    topDiv.appendChild(img);
    topDiv.appendChild(body);

    const footer = document.createElement("div");
    footer.className = "card-footer";

    const brand = document.createElement("strong");
    brand.textContent = "Brand: " + item.brand;

    const btn = document.createElement("button");
    btn.className = "btn btn-small";
    btn.textContent = "Inquire";
    btn.addEventListener("click", function () {
      openModal(item.name);
    });

    footer.appendChild(brand);
    footer.appendChild(btn);

    card.appendChild(topDiv);
    card.appendChild(footer);
    grid.appendChild(card);
  });
}

let activeCategory = null;


// Dati mong code (huwag galawin)
function filterProducts(category, btn) {
  document.querySelectorAll(".filter-btn").forEach(function (b) {
    b.classList.remove("active");
  });
  if (btn) btn.classList.add("active");

  if (category === "all") {
    displayProducts(products);
  } else {
    displayProducts(products.filter(function (p) {
      return p.category === category;
    }));
  }
}


function filterProducts(category, btn) {
  document.querySelectorAll(".filter-btn").forEach(function (b) {
    b.classList.remove("active");
  });
  if (btn) btn.classList.add("active");

  if (category === "all") {
    displayProducts(products);
  } else {
    displayProducts(products.filter(function (p) {
      return p.category === category;
    }));
  }
}


/// =========================================
// 4. SPECS MODAL (EXACT 3-COLUMN TABLE LAYOUT)
// =========================================
function openSpecsModal(item) {
  const modal = document.getElementById("specsModal");
  if (!modal) return;

  document.getElementById("specsModalImg").src = item.image || "";
  document.getElementById("specsModalCategory").textContent = item.category || "";
  document.getElementById("specsModalTitle").textContent = item.name || "";
  document.getElementById("specsModalDesc").textContent = item.desc || "";

  const listEl = document.getElementById("specsModalList");
  listEl.innerHTML = "";

  const specsData = item.specs || [];

  // FORMAT A: Grouped Object (Accordion + 3-Column Spec Table)
  if (!Array.isArray(specsData) && typeof specsData === "object") {
    const categories = Object.keys(specsData);
    categories.forEach(function (categoryName, index) {
      createAccordionSection(listEl, categoryName, specsData[categoryName], index === 0);
    });
  } 
  // FORMAT B: Lumang Array Format (Backward Compatible)
  else if (Array.isArray(specsData)) {
    specsData.forEach(function (specText, index) {
      if (typeof specText === "string" && specText.includes(":")) {
        const parts = specText.split(":");
        const title = parts.at(0).trim();
        const detail = parts.slice(1).join(":").trim();
        createAccordionSection(listEl, title, [detail], index === 0);
      } else {
        createAccordionSection(listEl, "Specification " + (index + 1), [specText], index === 0);
      }
    });
  }

  const inquireBtn = document.getElementById("specsInquireBtn");
  if (inquireBtn) {
    inquireBtn.onclick = function () {
      closeSpecsModal();
      if (typeof openModal === "function") {
        openModal(item.name);
      }
    };
  }

  modal.style.setProperty("display", "flex", "important");
  modal.classList.add("show", "active");
}

function createAccordionSection(container, title, detailsArray, isOpenByDefault) {
  const li = document.createElement("li");
  li.className = "spec-acc-item" + (isOpenByDefault ? " open" : "");

  // Accordion Header
  const headerBtn = document.createElement("button");
  headerBtn.type = "button";
  headerBtn.className = "spec-acc-header";
  headerBtn.innerHTML = `
    <span class="spec-acc-title">${title}</span>
    <span class="spec-acc-symbol">${isOpenByDefault ? "−" : "+"}</span>
  `;

  // Accordion Body (Clean 3-Column Spec Table)
  const bodyDiv = document.createElement("div");
  bodyDiv.className = "spec-acc-body";

  const items = Array.isArray(detailsArray) ? detailsArray : [detailsArray];
  items.forEach(function (rowStr) {
    const rowDiv = document.createElement("div");
    rowDiv.className = "spec-table-row";

    if (typeof rowStr === "string" && rowStr.includes("|")) {
      const cols = rowStr.split("|").map(function (c) { return c.trim(); });

      if (cols.length >= 3) {
        // 3 Columns: Label | Unit | Value
        rowDiv.innerHTML = `
          <span class="spec-col-label">${cols.at(0)}</span>
          <span class="spec-col-unit">${cols.at(1)}</span>
          <span class="spec-col-value">${cols.at(2)}</span>
        `;
      } else {
        // 2 Columns (Walang unit): Label | Blangko | Value
        rowDiv.innerHTML = `
          <span class="spec-col-label">${cols.at(0)}</span>
          <span class="spec-col-unit"></span>
          <span class="spec-col-value">${cols.at(1)}</span>
        `;
      }
    } else {
      // Single text fallback
      rowDiv.className = "spec-table-row single-col";
      rowDiv.innerHTML = `<span class="spec-col-label">${rowStr}</span>`;
    }

    bodyDiv.appendChild(rowDiv);
  });

  // Click Toggle
  headerBtn.onclick = function () {
    const isCurrentlyOpen = li.classList.contains("open");

    container.querySelectorAll(".spec-acc-item.open").forEach(function (openItem) {
      openItem.classList.remove("open");
      openItem.querySelector(".spec-acc-symbol").textContent = "+";
    });

    if (!isCurrentlyOpen) {
      li.classList.add("open");
      headerBtn.querySelector(".spec-acc-symbol").textContent = "−";
    }
  };

  li.appendChild(headerBtn);
  li.appendChild(bodyDiv);
  container.appendChild(li);
}

function closeSpecsModal() {
  const modal = document.getElementById("specsModal");
  if (modal) {
    modal.style.setProperty("display", "none", "important");
    modal.classList.remove("show", "active");
  }
}

window.addEventListener("click", function (event) {
  const specsModal = document.getElementById("specsModal");
  if (event.target === specsModal) {
    closeSpecsModal();
  }
});

// 5. INQUIRY MODAL
function openModal(productName) {
  const label = document.getElementById("selectedProductText");
  const modal = document.getElementById("inquiryModal");
  if (label) label.textContent = "Unit: " + productName;
  if (modal) modal.style.display = "flex";
}

function closeModal() {
  const modal = document.getElementById("inquiryModal");
  if (modal) modal.style.display = "none";
}

window.addEventListener("click", function (e) {
  if (e.target === document.getElementById("inquiryModal")) closeModal();
  if (e.target === document.getElementById("specsModal")) closeSpecsModal();
});

// 6. BRANCHES
function displayBranches(list) {
  const grid = document.getElementById("branchGrid");
  if (!grid) return;
  grid.innerHTML = "";

  list.forEach(function (b) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<div class="card-body">' +
      '<span class="badge">' + b.province + "</span>" +
      "<h3>" + b.name + "</h3>" +
      "<p>" + b.address + "</p>" +
      "</div>" +
      '<div class="card-footer"><span>' + b.contact + "</span></div>";
    grid.appendChild(card);
  });
}

function populateBranchDropdown() {
  const select = document.getElementById("branchSelect");
  if (!select) return;
  branchList.forEach(function (b) {
    const opt = document.createElement("option");
    opt.value = b.name;
    opt.textContent = b.name + " (" + b.province + ")";
    select.appendChild(opt);
  });
}

function filterBranches() {
  const input = document.getElementById("branchSearch");
  const grid = document.getElementById("branchGrid");
  if (!input || !grid) return;

  const term = input.value.toLowerCase().trim();
  let visible = 0;

  Array.from(grid.children).forEach(function (card) {
    const match = card.textContent.toLowerCase().includes(term);
    card.style.display = match ? "" : "none";
    if (match) visible++;
  });

  const noRes = document.getElementById("noResults");
  if (noRes) noRes.style.display = visible === 0 ? "block" : "none";
}

// 7. EMAIL SENDING (FORMSUBMIT)
const COMPANY_EMAIL = "elmar.adaoag@equitymachineries.com.ph";

async function sendFormDataToEmail(form, subject, successMsg, extraData, onDone) {
  const btn = form.querySelector('button[type="submit"]');
  const oldText = btn ? btn.textContent : "";
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Sending...";
  }

  const payload = Object.assign(
    { _subject: subject, _template: "table", _captcha: "false" },
    extraData || {}
  );

  new FormData(form).forEach(function (val, key) {
    payload[key.replace(/[^a-zA-Z0-9_]/g, "_")] = val;
  });

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${COMPANY_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

      if (data.success === "true" || data.success === true) {
        alert("Salamat! Naipadala na ang iyong inquiry sa aming email. Tatawagan ka namin sa lalong madaling panahon.");
        form.reset();
        if (onDone) onDone();
    } else {
      throw new Error(data.message || "Hindi naipadala ang email.");
    }
  } catch (err) {
    alert("Error: " + err.message + "\n\nTumawag sa (078) 652-2214.");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = oldText;
    }
  }
}


// 8. HERO SLIDER & PAGE INIT
let currentSlide = 0;
function changeSlide(dir) {
const container = document.getElementById("slidesContainer");
const slides = document.querySelectorAll(".slide");
if (!container || slides.length === 0) return;
currentSlide = (currentSlide + dir + slides.length) % slides.length;
container.style.transform = "translateX(-" + currentSlide * 100 + "%)";
}

document.addEventListener("DOMContentLoaded", function () {
displayProducts(products);
displayBranches(branchList);
populateBranchDropdown();

// Active navigation link highlight
document.querySelectorAll(".nav-item").forEach(function (link) {
link.addEventListener("click", function () {
document.querySelectorAll(".nav-item").forEach(function (item) {
item.classList.remove("active");
});
this.classList.add("active");
});
});

// Inquiry Form
const inquiryForm = document.getElementById("inquiryForm");
if (inquiryForm) {
inquiryForm.addEventListener("submit", function (e) {
e.preventDefault();
const unit = document.getElementById("selectedProductText").textContent;
sendFormDataToEmail(
this,
"Product Inquiry - " + unit,
"Salamat! Naipadala na ang iyong inquiry.",
{ Selected_Unit: unit },
closeModal
);
});
}

// Service Form
const serviceForm = document.getElementById("serviceForm");
if (serviceForm) {
serviceForm.addEventListener("submit", function (e) {
e.preventDefault();
sendFormDataToEmail(
this,
"Service Booking Request",
"Salamat! Natanggap na namin ang iyong service request.",
{},
null
);
});
}
});

// --- BRANCH FILTER & SEARCH LOGIC ---
function filterBranches(province, clickedBtn) {
  // I-update ang active button style
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  if (clickedBtn) clickedBtn.classList.add('active');

  // Linisin ang search box kapag nagpalit ng tab
  const searchInput = document.getElementById('branchSearchInput');
  if (searchInput) searchInput.value = '';

  // Ipakita o itago ang province groups
  const groups = document.querySelectorAll('.province-group');
  groups.forEach(group => {
    group.querySelectorAll('.branch-row').forEach(row => row.style.display = '');
    if (province === 'all' || group.dataset.province === province) {
      group.style.display = 'block';
    } else {
      group.style.display = 'none';
    }
  });
}

function searchBranches() {
  const query = document.getElementById('branchSearchInput').value.toLowerCase().trim();
  const groups = document.querySelectorAll('.province-group');

  // I-reset ang active tab sa "All Branches" habang nagta-type sa search
  document.querySelectorAll('.tab-btn').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === 0);
  });

  groups.forEach(group => {
    let hasVisibleRow = false;
    const rows = group.querySelectorAll('.branch-row');

    rows.forEach(row => {
      const text = row.innerText.toLowerCase();
      if (text.includes(query)) {
        row.style.display = '';
        hasVisibleRow = true;
      } else {
        row.style.display = 'none';
      }
    });

    group.style.display = hasVisibleRow ? 'block' : 'none';
  });
}

function toggleEmiChat() {
  const box = document.getElementById("emiChatBox");
  if (box) box.classList.toggle("open");
}

function appendEmiMessage(text, sender) {
  const messages = document.getElementById("emiChatMessages");
  const msgDiv = document.createElement("div");
  msgDiv.className = "emi-msg " + sender;
  msgDiv.innerHTML = text;
  messages.appendChild(msgDiv);
  messages.scrollTop = messages.scrollHeight;
}

function getEmiBotReply(input) {
  const text = input.toLowerCase();

  if (text.includes("product") || text.includes("kubota") || text.includes("honda") || text.includes("bajaj") || text.includes("tractor") || text.includes("presyo") || text.includes("price")) {
    return "Nag-aalok po kami ng <strong>Kubota</strong> (Tractors, Harvesters, Construction Equipment), <strong>Honda</strong>, <strong>Bajaj</strong>, at iba pang agricultural machineries. Puwede ninyong tingnan ang buong listahan sa <a href='#products'>Products Section</a> o mag-request ng quotation sa aming form.";
  }
  if (text.includes("branch") || text.includes("location") || text.includes("saan") || text.includes("address") || text.includes("cauayan") || text.includes("isabela")) {
    return "Ang aming Main Office ay matatagpuan sa <strong>Cauayan City, Isabela</strong>, at may mga branches din kami sa iba't ibang bahagi ng Northern Luzon. Tingnan ang kumpletong address sa <a href='#branches'>Branches Section</a>.";
  }
  if (text.includes("service") || text.includes("repair") || text.includes("pms") || text.includes("parts") || text.includes("maintenance")) {
    return "Mayroon kaming authorized <strong>Service & Genuine Spare Parts</strong> para sa inyong makinarya. Puwede kayong magpa-schedule sa aming <a href='#service'>Service Request Form</a>.";
  }
  if (text.includes("contact") || text.includes("number") || text.includes("tawag") || text.includes("email")) {
    return "Puwede ninyo kaming kontakin direktang gamit ang mga detalye sa <a href='#contact'>Contact Section</a> o mag-iwan ng mensahe sa form para matawagan kayo ng aming team.";
  }
  return "Salamat sa inyong mensahe! Para sa mas detalyadong sagot o quotation, mangyaring punan ang aming <a href='#service'>Inquiry / Service Form</a> o pumili sa mga buttons sa ibaba.";
}

function sendQuickReply(topic) {
  appendEmiMessage(topic, "user");
  setTimeout(() => {
    appendEmiMessage(getEmiBotReply(topic), "bot");
  }, 400);
}

function handleEmiChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById("emiUserInput");
  const text = input.value.trim();
  if (!text) return;

  appendEmiMessage(text, "user");
  input.value = "";

  setTimeout(() => {
    appendEmiMessage(getEmiBotReply(text), "bot");
  }, 500);
}

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  // Guard first: avoid errors if the header/menu is absent on another page.
  if (!menuToggle || !mainNav) return;

  const toggleIcon = menuToggle.querySelector('i');
  menuToggle.setAttribute('aria-expanded', 'false');

  // Buksan o isara ang menu kapag pinindot ang burger button
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');

    const isOpen = mainNav.classList.contains('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    if (toggleIcon) {
      if (isOpen) {
        toggleIcon.classList.replace('fa-bars', 'fa-xmark');
      } else {
        toggleIcon.classList.replace('fa-xmark', 'fa-bars');
      }
    }
  });

  // Isara ang menu kapag pumili ng link ang user
  document.querySelectorAll('.main-nav .nav-item').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      if (toggleIcon) toggleIcon.classList.replace('fa-xmark', 'fa-bars');
    });
  });

  // I-reset kung sakaling i-resize ang browser pabalik sa desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mainNav.classList.contains('open')) {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      if (toggleIcon) toggleIcon.classList.replace('fa-xmark', 'fa-bars');
    }
  });
});



function openCategory(category, cardElement) {
  const displayArea = document.getElementById("productDisplayArea");
  const titleEl = document.getElementById("selectedCategoryTitle");

  if (cardElement.classList.contains("active-card") && displayArea.style.display === "block") {
    closeProducts();
    return;
  }

  document.querySelectorAll(".category-card").forEach(function (c) {
    c.classList.remove("active-card");
  });
  cardElement.classList.add("active-card");

  titleEl.textContent = category;
  displayArea.style.display = "block";

  filterProducts(category, null);
  displayArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeProducts() {
  document.getElementById("productDisplayArea").style.display = "none";
  document.querySelectorAll(".category-card").forEach(function (c) {
    c.classList.remove("active-card");
  });
}

window.addEventListener("load", function () {
  if (typeof products === "undefined") return;
  document.querySelectorAll(".category-card").forEach(function (card) {
    const cat = card.getAttribute("data-cat");
    const match = products.find(function (p) { return p.category === cat; });
    const imgEl = card.querySelector("img");
    if (match && imgEl) {
      // Kukunin ang unang string value na mukhang image path (.png, .jpg, .webp, data:image)
      const imgUrl = Object.values(match).find(function (v) {
        return typeof v === "string" && (v.includes("/") || v.includes(".png") || v.includes(".jpg") || v.includes(".webp"));
      });
      if (imgUrl) imgEl.src = imgUrl;
    }
  });
});

let openedCategory = null;


function fillKubotaCardImages() {
  if (typeof products === "undefined") return;
  document.querySelectorAll(".kubota-card").forEach(function (card) {
    const cat = card.getAttribute("data-cat");
    const match = products.find(function (p) { return p.category === cat; });
    const imgEl = card.querySelector("img");
    if (match && imgEl) {
      const imgUrl = Object.values(match).find(function (v) {
        return typeof v === "string" && (v.includes("/") || v.includes(".png") || v.includes(".jpg") || v.includes(".webp"));
      });
      if (imgUrl) imgEl.src = imgUrl;
    }
  });
}

function openCategory(category, cardElement) {
  const displayArea = document.getElementById("productDisplayArea");
  const titleEl = document.getElementById("selectedCategoryTitle");
  const grid = document.getElementById("productGrid");

  if (!displayArea || !titleEl || !grid || !cardElement) return;

  if (
    cardElement.classList.contains("active-kubota") &&
    displayArea.style.display === "block"
  ) {
    closeProducts();
    return;
  }

  document.querySelectorAll(".kubota-card").forEach(function (card) {
    card.classList.remove("active-kubota");
  });

  cardElement.classList.add("active-kubota");
  titleEl.textContent = category;

  // Reveal only after the visitor selects a category.
  displayArea.style.display = "block";
  grid.style.display = "grid";

  filterProducts(category, null);
  displayArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeProducts() {
  const displayArea = document.getElementById("productDisplayArea");
  const grid = document.getElementById("productGrid");

  if (displayArea) displayArea.style.display = "none";
  if (grid) grid.style.display = "none";

  document.querySelectorAll(".kubota-card").forEach(function (card) {
    card.classList.remove("active-kubota");
  });
}

fillKubotaCardImages();
document.addEventListener("DOMContentLoaded", fillKubotaCardImages);

// Removed obsolete home-slider initializer: index.html has no #home, #slidesContainer, or #sliderDots elements.
document.addEventListener("DOMContentLoaded", function () {
  const closeBtn = document.querySelector(".kubota-close-btn");
  const displayArea = document.getElementById("productDisplayArea");

  if (closeBtn && displayArea) {
    const hideBox = function (e) {
      e.preventDefault();
      e.stopPropagation();
      displayArea.style.setProperty("display", "none", "important");
    };

    closeBtn.addEventListener("click", hideBox);
    closeBtn.addEventListener("touchend", hideBox);
  }
});

// =========================================================
// COMPLETE IMPLEMENTS GALLERY POPUP SYSTEM
// =========================================================
// =========================================================
// COMPLETE IMPLEMENTS GALLERY POPUP & DIRECT LINK SYSTEM
// =========================================================
const unitImplementsMap = {
  "Kubota Tractor L4028": [
    { name: "RH241 - Rotary Harrow", image: "img/implements/RH241.png" },
    { name: "SX135 - Rotary Slasher", image: "img/implements/SX135.png" },
    { name: "DH226E - Disc Harrow", image: "img/implements/DH226E.png" },
    { name: "MS360 - Maize (Corn Seeder)", image: "img/implements/MS360-corn-seader.png" },
    { name: "DH225E - Disc Harrow", image: "img/implements/DH225E.png" },
    { name: "DP224E-HP2 - Disc Plow", image: "img/implements/DP224E-HP2 - Disc Plow.png" }
  ],
  "Kubota Tractor L5228": [
    { name: "RH241 - Rotary Harrow", image: "img/implements/RH241.png" },
    { name: "SX145 - Rotary Slasher", image: "img/implements/SX135.png" },
    { name: "SP420-Sugarcane Planter", image: "img/implements/DH226E.png" },
    { name: "MS360 - Maize (Corn Seeder)", image: "img/implements/MS360-corn-seader.png" },
    { name: "DH245-6F - Disc Harrow", image: "img/implements/DH225E.png" },
    { name: "DP224E-HP2 - Disc Plow", image: "img/implements/DP224E-HP2 - Disc Plow.png" },
    { name: "SGB470-Sugarcane Grabber", image: "img/implements/DP224E-HP2 - Disc Plow.png" }
  ],
  "Kubota Tractor M108s": [
    { name: "CP200F – Cassava Planter", image: "img/implements/cp200f.png" },
    { name: "SP920 – Sugarcane Planter", image: "img/implements/SP920-sugarcane-planter.png" }
  ],
  "Kubota Tractor M7040": [
    { name: "CP200F – Cassava Planter", image: "img/implements/cp200f.png" },
    { name: "RX220GA – Rotary Tiller", image: "img/implements/RX200GA.png" },
    { name: "FD206J-Front Dozer", image: "img/implements/FD206J-Front Dozer.png" },
    { name: "DH266JW – Disc Harrow", image: "img/implements/DH266JW.png" }
  ],
  "Kubota Tractor M9540": [
    { name: "CP200F – Cassava Planter", image: "img/implements/cp200f.png" },
    { name: "SP920 – Sugarcane Planter", image: "img/implements/SP920-sugarcane-planter.png" },
    { name: "DP264L – Disc Plow", image: "img/implements/DP264L.png" }
  ],
  "Kubota Tractor MU5702": [
    { name: "CP200F – Cassava Planter", image: "img/implements/cp200f.png" },
    { name: "RX220GA – Rotary Tiller", image: "img/implements/RX200GA.png" },
    { name: "FD203G – Front Dozer", image: "img/implements/FD203G-Front Dozer.png" },
    { name: "DH266JW – Disc Harrow", image: "img/implements/DH266JW.png" }
  ],
  "Kubota Tractor L3228": [
    { name: "RH241 - Rotary Harrow", image: "img/implements/RH241.png" },
    { name: "SX135 - Rotary Slasher", image: "img/implements/SX135.png" }
  ],
  "Kubota Harvester DC70 Pro PH": [
    { name: "CH70 Corn Header", image: "img/implements/CH70.png" }
  ],
    "Kubota Harvester DC93 Pro PH": [
    { name: "CH70 (93) Corn Header", image: "img/implements/CH70-(93).png" }
  ],
};

let currentMappedImplements = [];
let currentUnitName = "";

setInterval(() => {
  const modal = document.getElementById("specsModal");
  const titleEl = document.getElementById("specsModalTitle");
  const btn = document.getElementById("viewImplementsBtn");

  if (!modal || !titleEl || !btn) return;

  const titleText = titleEl.textContent.trim();
  const matchedList = unitImplementsMap[titleText];

  if (matchedList && matchedList.length > 0) {
    currentMappedImplements = matchedList;
    currentUnitName = titleText;
    btn.style.display = "flex";
  } else {
    currentMappedImplements = [];
    btn.style.display = "none";
  }
}, 200);

function openImplementsGallery() {
  const modal = document.getElementById("implementsGalleryModal");
  const titleEl = document.getElementById("implementsGalleryTitle");
  const grid = document.getElementById("implementsGalleryGrid");

  if (!modal || !titleEl || !grid) return;

  titleEl.textContent = `Compatible Implements - ${currentUnitName}`;
  grid.innerHTML = "";

  currentMappedImplements.forEach(imp => {
    const card = document.createElement("div");
    card.className = "implement-img-card";
    card.innerHTML = `
      <img src="${imp.image}" alt="${imp.name}" onerror="this.src='img/placeholder.png'" />
      <p>${imp.name}</p>
      <span class="imp-view-link">View Specs &rarr;</span>
    `;

    card.onclick = function() {
      goToImplementProduct(imp.name);
    };

    grid.appendChild(card);
  });

  modal.style.display = "flex";
}

function closeImplementsGallery() {
  const modal = document.getElementById("implementsGalleryModal");
  if (modal) modal.style.display = "none";
}

function goToImplementProduct(implementName) {
  closeImplementsGallery();
  const specsModal = document.getElementById("specsModal");
  if (specsModal) specsModal.style.display = "none";

  const implementsCatCard = document.querySelector('.kubota-card[data-cat="Implements"]');
  const displayArea = document.getElementById("productDisplayArea");

  if (implementsCatCard && typeof openCategory === "function") {
    if (!implementsCatCard.classList.contains("active-kubota") || displayArea.style.display === "none") {
      openCategory("Implements", implementsCatCard);
    }
  }

  const parts = implementName.split(/[-–]/);
  const modelCode = (parts[0] || implementName).trim().toLowerCase();

  setTimeout(() => {
    const grid = document.getElementById("productGrid");
    const productCards = Array.from(grid.children);
    const targetCard = productCards.find(c => c.textContent.toLowerCase().includes(modelCode));

    if (targetCard) {
      const index = productCards.indexOf(targetCard);
      const targetPage = Math.floor(index / 6) + 1;
      grid.dataset.page = targetPage;

      setTimeout(() => {
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
        targetCard.style.outline = "3px solid #e65100";
        setTimeout(() => { targetCard.style.outline = ""; }, 2500);

        const specsTrigger = targetCard.querySelector("button:not([onclick*='inquire']), .specs-btn, img");
        if (specsTrigger) specsTrigger.click();
      }, 250);
    }
  }, 300);
}

// =========================================================
// AUTOMATIC PAGINATION (6 ITEMS PER PAGE + AUTO RESET)
// =========================================================
setInterval(() => {
  const area = document.getElementById('productDisplayArea');
  const grid = document.getElementById('productGrid');
  const title = document.getElementById('selectedCategoryTitle')?.innerText || '';
  if (!area || !grid) return;

  if (grid.dataset.cat !== title) {
    grid.dataset.cat = title;
    grid.dataset.page = 1;
  }

  const cards = Array.from(grid.children);
  const perPage = 6;
  const totalPages = Math.ceil(cards.length / perPage);

  let nav = area.querySelector('.kubota-pagination');
  if (!nav) {
    nav = document.createElement('div');
    nav.className = 'kubota-pagination';
    area.appendChild(nav);
  }

  if (totalPages <= 1) {
    nav.innerHTML = '';
    return;
  }

  let page = Number(grid.dataset.page) || 1;
  if (page > totalPages) page = 1;

  cards.forEach((c, i) => {
    c.style.display = (i >= (page - 1) * perPage && i < page * perPage) ? '' : 'none';
  });

  if (nav.dataset.sig !== `${title}-${page}-${totalPages}`) {
    nav.dataset.sig = `${title}-${page}-${totalPages}`;
    nav.innerHTML = '';
    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kubota-page-btn' + (i === page ? ' active' : '');
      btn.innerText = i;
      btn.onclick = () => {
        grid.dataset.page = i;
        area.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      nav.appendChild(btn);
    }
  }
}, 200);

// Hindi kailangan ng hiwalay na touchend listener.
// Native button click + onclick handler ang gagamitin para maiwasan
// ang double-trigger sa mobile browsers.


function sortKubotaGroup(group) {
  // 1. I-highlight ang active button sa filter tabs
  document.querySelectorAll('.k-tab').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-filter') === group);
  });

  // 2. I-filter ang .kubota-card base sa data-group
  const cards = document.querySelectorAll('#categoryCardsGrid .kubota-card');
  cards.forEach(card => {
    const cardGroup = card.getAttribute('data-group');
    card.classList.remove('fade-sort');

    if (group === 'all' || cardGroup === group) {
      card.style.display = '';
      void card.offsetWidth; // Reset animation
      card.classList.add('fade-sort');
    } else {
      card.style.display = 'none';
    }
  });

  // 3. Isara ang open product display area para hindi nakaharang habang nag-so-sort
  if (typeof closeProducts === 'function') {
    closeProducts();
  }
}



// =========================================================
// ANNOUNCEMENT / NEWS / EVENTS / FIELD-ACTIVITY POSTER GALLERIES
// Add more <img> elements inside each .poster-track in index.html.
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  const galleries = Array.from(document.querySelectorAll("[data-gallery]"));
  const lightbox = document.getElementById("posterLightbox");
  if (!galleries.length) return;

  let activeGallery = null;
  let activeIndex = 0;

  function imagesFor(gallery) {
    return Array.from(gallery.querySelectorAll(".poster-track img"));
  }

  function showGalleryImage(gallery, index) {
    const images = imagesFor(gallery);
    if (!images.length) return;

    const current = (index + images.length) % images.length;
    gallery.dataset.current = String(current);

    const track = gallery.querySelector(".poster-track");
    if (track) track.style.transform = `translateX(-${current * 100}%)`;

    const counter = gallery.querySelector(".poster-counter");
    if (counter) counter.textContent = `${current + 1} / ${images.length}`;

    const prev = gallery.querySelector(".poster-prev");
    const next = gallery.querySelector(".poster-next");
    const hasMultiple = images.length > 1;
    if (prev) prev.hidden = !hasMultiple;
    if (next) next.hidden = !hasMultiple;
    if (counter) counter.hidden = !hasMultiple;
  }

  galleries.forEach(gallery => {
    const images = imagesFor(gallery);
    images.forEach(img => {
      img.addEventListener("click", () => openLightbox(gallery, Number(gallery.dataset.current || 0)));
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(gallery, Number(gallery.dataset.current || 0));
        }
      });
    });

    gallery.querySelector(".poster-prev")?.addEventListener("click", () => {
      showGalleryImage(gallery, Number(gallery.dataset.current || 0) - 1);
    });
    gallery.querySelector(".poster-next")?.addEventListener("click", () => {
      showGalleryImage(gallery, Number(gallery.dataset.current || 0) + 1);
    });

    // Touch swipe support for phones and tablets.
    let touchStartX = 0;
    let touchStartY = 0;
    gallery.addEventListener("touchstart", event => {
      if (!event.changedTouches.length) return;
      touchStartX = event.changedTouches[0].clientX;
      touchStartY = event.changedTouches[0].clientY;
    }, { passive: true });
    gallery.addEventListener("touchend", event => {
      if (!event.changedTouches.length || images.length < 2) return;
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      const deltaY = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
        showGalleryImage(gallery, Number(gallery.dataset.current || 0) + (deltaX < 0 ? 1 : -1));
      }
    }, { passive: true });

    showGalleryImage(gallery, 0);
  });

  function openLightbox(gallery, index) {
    if (!lightbox) return;
    activeGallery = gallery;
    activeIndex = index;
    updateLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("poster-lightbox-open");
  }

  function updateLightbox() {
    if (!lightbox || !activeGallery) return;
    const images = imagesFor(activeGallery);
    if (!images.length) return;
    activeIndex = (activeIndex + images.length) % images.length;
    const source = images[activeIndex];
    const preview = lightbox.querySelector("img");
    if (preview) {
      preview.src = source.currentSrc || source.src;
      preview.alt = source.alt || "Poster";
    }
    const counter = lightbox.querySelector(".poster-lightbox-counter");
    if (counter) counter.textContent = `${activeIndex + 1} / ${images.length}`;
    const hasMultiple = images.length > 1;
    lightbox.querySelector(".poster-lightbox-prev").hidden = !hasMultiple;
    lightbox.querySelector(".poster-lightbox-next").hidden = !hasMultiple;
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("poster-lightbox-open");
    activeGallery = null;
  }

  lightbox?.querySelector(".poster-lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.querySelector(".poster-lightbox-prev")?.addEventListener("click", () => {
    if (activeGallery) { activeIndex--; updateLightbox(); }
  });
  lightbox?.querySelector(".poster-lightbox-next")?.addEventListener("click", () => {
    if (activeGallery) { activeIndex++; updateLightbox(); }
  });

  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", event => {
    if (!lightbox?.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft" && activeGallery) { activeIndex--; updateLightbox(); }
    if (event.key === "ArrowRight" && activeGallery) { activeIndex++; updateLightbox(); }
  });
});
