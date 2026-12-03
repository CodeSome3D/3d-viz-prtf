/**
 * PORTFOLIO WORKS DATA
 * ----------------------------------------------------
 * Allowed DCC Tools: "3ds Max", "Blender", "Cinema 4D", "Autodesk Fusion", "ZBrush"
 * Allowed Render Engines: "Corona", "Cycles", "Redshift", "Hybrid" (3D renders combined with AI)
 * Industries (one or more): "Industrial machinery", "Consumer products", "Medical equipment", "Exploded views & internals", "Architecture", "Personal"
 *   ("Personal" works are shown in the separate Personal section below the main grid)
 * YouTube videos: add "youtube": "https://youtu.be/VIDEO_ID" ("file" is then an optional poster image)
 * Projects: "project": "url-slug" + "items": [{ "file": ... } or { "youtube": ... }, ...] (2+ items, first = cover)
 * Last updated: 2026-12-03
 */

window.PORTFOLIO_WORKS = [
  {
    "id": "001",
    "name": "Mayekawa Compressor",
    "dcc": [
      "Blender"
    ],
    "renderer": "Cycles",
    "category": "Product",
    "industries": [
      "Industrial machinery"
    ],
    "year": "2025",
    "description": "Mayekawa Compressor product visualization in studio environment.",
    "project": "mayekawa-compressor",
    "items": [
      {
        "file": "images/product_mayekawa-compressor_01.jpg",
        "name": "Mayekawa Compressor Studio"
      },
      {
        "file": "images/product_mayekawa-compressor_02.jpg",
        "name": "Mayekawa Compressor Closeup",
        "description": "Mayekawa Compressor product visualization closeup view."
      },
      {
        "file": "images/product_mayekawa-compressor_03.jpg",
        "name": "Mayekawa Close-up",
        "description": "Details View of Mayekawa Compressor",
        "year": "2026"
      }
    ]
  },
  {
    "id": "002",
    "name": "SKAKO Alpha Mixer",
    "youtube": "https://youtu.be/IjeCW8p91CI",
    "dcc": [
      "Blender"
    ],
    "renderer": "Cycles",
    "category": "Product",
    "industries": [
      "Industrial machinery"
    ],
    "year": "2024",
    "description": "Industrial concrete mixer presentation for Nordic Story and SKAKO"
  },
  {
    "id": "003",
    "name": "Holographic Sight Explosion Scheme",
    "dcc": [
      "Blender"
    ],
    "renderer": "Cycles",
    "category": "Product",
    "industries": [
      "Consumer products",
      "Exploded views & internals"
    ],
    "year": "2025",
    "description": "CAD model animation, shading, rendering, motion graphics",
    "project": "holographic-sight-explosion-scheme",
    "items": [
      {
        "file": "images/Holosite_ES_01_exploded_scheme_logo.png",
        "name": "Explosion Scheme with callouts"
      },
      {
        "youtube": "https://youtu.be/K6V8VLXAK-k"
      },
      {
        "file": "images/Holosite_ES_01_03_2_logo.png",
        "name": "Holographic Site view 01"
      },
      {
        "file": "images/Holosite_ES_01_04_2_logo.png",
        "name": "Holographic Site view 02"
      }
    ]
  },
  {
    "id": "004",
    "name": "GoldLine - Electrosurgical Pen CAD model",
    "project": "goldline-electrosurgical-pen-cad-model",
    "items": [
      {
        "file": "images/goldline-cad/goldline-01-cad-logo.jpg",
        "description": "GoldLine CAD view 01",
        "name": "GoldLine 01"
      },
      {
        "file": "images/goldline-cad/goldline-02-cad-logo.jpg",
        "description": "GoldLine CAD view 02",
        "name": "GoldLine 02"
      },
      {
        "file": "images/goldline-cad/goldline-03-cad-logo.jpg",
        "description": "GoldLine CAD view 03",
        "name": "GoldLine 03"
      },
      {
        "file": "images/goldline-cad/goldline-04-logo.jpg",
        "description": "GoldLine overall view",
        "name": "GoldLine 04"
      },
      {
        "file": "images/goldline-cad/goldline-05-logo.png",
        "description": "GoldLine flat view",
        "name": "GoldLine 05"
      },
      {
        "file": "images/goldline-cad/goldline-06-logo.jpg",
        "description": "GoldLine buttons",
        "name": "GoldLine 06"
      },
      {
        "file": "images/goldline-cad/goldline-07-logo.jpg",
        "description": "GoldLine blade view",
        "name": "GoldLine 07"
      },
      {
        "file": "images/goldline-cad/goldline-08-logo.jpg",
        "description": "GoldLine before operation",
        "name": "GoldLine 08"
      },
      {
        "file": "images/goldline-cad/goldline-09-logo.jpg",
        "description": "GoldLine in use 01",
        "name": "GoldLine 09"
      },
      {
        "file": "images/goldline-cad/goldline-10-logo.jpg",
        "description": "GoldLine in use 02",
        "name": "GoldLine 10"
      }
    ],
    "dcc": [
      "3ds Max",
      "Autodesk Fusion"
    ],
    "renderer": "Hybrid",
    "category": "Product",
    "year": "2026",
    "description": "CAD modelling and hybrid rendering of an electrosurgical pen",
    "industries": [
      "Consumer products"
    ],
    "cover": "images/goldline-cad/goldline-09-logo.jpg"
  },
  {
    "id": "005",
    "name": "PlumePort CAD model",
    "project": "plumeport-cad-model",
    "items": [
      {
        "file": "images/plumeport-01-cad-logo.jpg",
        "name": "PlumePort 01",
        "description": "PlumePort CAD model 01"
      },
      {
        "file": "images/plumeport-02-cad-logo.jpg",
        "name": "PlumePort 02",
        "description": "PlumePort CAD model 02"
      },
      {
        "file": "images/plumeport-03-cad-logo.jpg",
        "name": "PlumePort 03",
        "description": "PlumePort CAD model 03"
      },
      {
        "file": "images/plumeport-04-logo.jpg",
        "name": "PlumePort 04",
        "description": "PlumePort main view"
      },
      {
        "file": "images/plumeport-05-logo.png",
        "name": "PlumePort 05",
        "description": "PlumePort dial closeup"
      },
      {
        "file": "images/plumeport-06-logo.jpg",
        "name": "PlumePort 06",
        "description": "PlumePort crossection"
      },
      {
        "file": "images/plumeport-07-logo.jpg",
        "name": "PlumePort 07",
        "description": "PlumePort before operation"
      },
      {
        "file": "images/plumeport-08-logo.jpg",
        "name": "PlumePort 08",
        "description": "PlumePort real scale"
      },
      {
        "file": "images/plumeport-09-logo.jpg",
        "name": "PlumePort 09",
        "description": "PlumePort in use"
      }
    ],
    "cover": "images/plumeport-08-logo.jpg",
    "dcc": [
      "3ds Max",
      "Autodesk Fusion"
    ],
    "renderer": "Hybrid",
    "category": "Hard Surface",
    "year": "2026",
    "description": "PlumePort - a passive laparoscopic smoke filtration device",
    "industries": [
      "Medical equipment"
    ]
  },
  {
    "id": "006",
    "name": "Clicker Microdevice Internals",
    "file": "images/product_clicker-microdevice_01.png",
    "dcc": [
      "Blender"
    ],
    "renderer": "Cycles",
    "category": "Product",
    "industries": [
      "Consumer products",
      "Exploded views & internals"
    ],
    "year": "2025",
    "description": "High-tech industrial product design visualization."
  },
  {
    "id": "007",
    "name": "Industrial Mechanism",
    "dcc": [
      "Cinema 4D",
      "Autodesk Fusion"
    ],
    "renderer": "Redshift",
    "category": "Hard Surface",
    "industries": [
      "Industrial machinery",
      "Exploded views & internals"
    ],
    "year": "2020",
    "description": "Complex mechanical assembly showcasing anodized metals, machined grooves, and precision CAD modeling.",
    "project": "industrial-mechanism",
    "items": [
      {
        "file": "images/hardsurface_industrial-mechanism_01.png",
        "name": "Industrial Mechanism Closeup"
      },
      {
        "file": "images/hardsurface_industrial-mechanism_02.png",
        "name": "Hardsurface Industrial Mechanism Explosion Scheme",
        "description": "Explosion scheme of a CAD model",
        "category": "Product"
      }
    ]
  },
  {
    "id": "008",
    "name": "King Air",
    "file": "images/product_king-air_01.png",
    "dcc": [
      "3ds Max",
      "Blender"
    ],
    "renderer": "Cycles",
    "category": "Product",
    "industries": [
      "Industrial machinery"
    ],
    "year": "2025",
    "description": "Electric converted King Air aircraft with the new skin."
  },
  {
    "id": "009",
    "name": "Dansk Gummy Industry",
    "dcc": [
      "Blender"
    ],
    "renderer": "Cycles",
    "category": "Product",
    "industries": [
      "Industrial machinery"
    ],
    "year": "2024",
    "description": "Short project presentation made for Nordic Story.",
    "project": "dansk-gummy-industry",
    "items": [
      {
        "file": "images/ship.png",
        "name": "Ship arriving intro"
      },
      {
        "youtube": "https://youtu.be/IRKCQEEPsT8"
      }
    ]
  },
  {
    "id": "010",
    "name": "Modern 3D Printed House",
    "dcc": [
      "3ds Max"
    ],
    "renderer": "Corona",
    "category": "Archviz",
    "industries": [
      "Architecture"
    ],
    "year": "2020",
    "description": "Architectural visualization of the modern 3D printed house.",
    "project": "modern-3d-printed-house",
    "items": [
      {
        "file": "images/archviz_3d-printed-house_01.jpg",
        "name": "Modern 3D Printed House Details 01"
      },
      {
        "file": "images/archviz_3d-printed-house_02.jpg",
        "name": "Modern 3D Printed House Drone View"
      },
      {
        "file": "images/archviz_living-room_01.jpg",
        "name": "Kitchen",
        "description": "Scandinavian interior styling with neutral plaster, linen fabrics, and soft overcast daylight."
      },
      {
        "file": "images/archviz_bedroom_01.jpg",
        "name": "Cozy Minimalistic Bedroom",
        "description": "Minimalistic yet cozy bedroom in golden hour lighting atmosphere."
      },
      {
        "file": "images/archviz_coastal-pavilion_01.jpg",
        "name": "Coastal Pavilion 3D Printed",
        "description": "Contemporary coastal 3D Printed architecture rendering."
      },
      {
        "file": "images/archviz_3d-printed-house_03.jpg",
        "name": "Modern 3D Printed House Details 02"
      }
    ]
  },
  {
    "id": "011",
    "name": "Ring Crown - Studio Showcase",
    "file": "images/product_ring-crown_01.png",
    "dcc": [
      "Blender"
    ],
    "renderer": "Cycles",
    "category": "Product",
    "industries": [
      "Consumer products"
    ],
    "year": "2025",
    "description": "High-end luxury jewelry product rendering featuring studio caustics and diamond dispersion modeled with precision in Autodesk Fusion."
  },
  {
    "id": "012",
    "name": "Warehouse Industrial Logistics",
    "file": "images/product_kruger-pallet_01.png",
    "dcc": [
      "3ds Max",
      "Blender"
    ],
    "renderer": "Cycles",
    "category": "Product",
    "industries": [
      "Industrial machinery"
    ],
    "year": "2026",
    "description": "Commercial logistics packaging visualization featuring accurate shaders."
  },
  {
    "id": "013",
    "name": "Apple Recover Center",
    "youtube": "https://youtu.be/Q37Ps1oCBTA",
    "dcc": [
      "3ds Max"
    ],
    "renderer": "Corona",
    "category": "Product",
    "industries": [
      "Consumer products"
    ],
    "year": "2015",
    "description": "Apple Recover Center commercial for local store"
  },
  {
    "id": "014",
    "name": "Koh-Saah Ring",
    "dcc": [
      "3ds Max",
      "Blender",
      "ZBrush"
    ],
    "renderer": "Cycles",
    "category": "Product",
    "industries": [
      "Consumer products"
    ],
    "year": "2015",
    "description": "Gothic jewelry product viz in studio environment with dramatic lighting.",
    "project": "koh-saah-ring",
    "items": [
      {
        "file": "images/product_koh-saah-ring_01.jpg"
      },
      {
        "youtube": "https://youtu.be/TPQxkYQCTC8"
      },
      {
        "file": "images/product_koh-saah-ring_02.jpg",
        "name": "Koh-Saah Ring closeup"
      }
    ]
  },
  {
    "id": "015",
    "name": "Crypto Coins",
    "dcc": [
      "Blender"
    ],
    "renderer": "Cycles",
    "category": "Concept Art",
    "industries": [
      "Personal"
    ],
    "year": "2025",
    "description": "Stylized fintech art.",
    "project": "crypto-coins",
    "items": [
      {
        "file": "images/concept_crypto-monuments_01.png",
        "name": "Crypto Monuments - Columns"
      },
      {
        "file": "images/concept_crypto-monuments_02.png",
        "name": "Crypto Monuments - Circle",
        "description": "Monolithic circular composition with dramatic cinematic lighting and floating crypto coins."
      },
      {
        "file": "images/product_fintech-coins-cards_01.png",
        "name": "Fintech Tokenomics - Coins & Wallets",
        "description": "Premium credit card visual of frosted matte acrylics coins with embossed gold details.",
        "category": "Product"
      },
      {
        "youtube": "https://youtu.be/w3AJ56_0MQM",
        "name": "Crypto Coins Circle Loop",
        "description": "Stylized fintech art with acrylic and gold crypto coins and dramatic lighting."
      },
      {
        "youtube": "https://youtu.be/WB2L9Gr32Mc",
        "name": "Crypto Coins Spin Loop",
        "description": "Stylized fintech art with looped spinning crypto coins"
      }
    ]
  },
  {
    "id": "016",
    "name": "Space Teapot",
    "youtube": "https://youtu.be/YuVY5nLMOYQ",
    "dcc": [
      "3ds Max"
    ],
    "renderer": "Corona",
    "category": "Concept Art",
    "industries": [
      "Personal"
    ],
    "year": "2025",
    "description": "Short fun animation made with tyFlow and Phoenix FD"
  },
  {
    "id": "017",
    "name": "Cinematic Views Exploration",
    "dcc": [
      "Cinema 4D"
    ],
    "renderer": "Redshift",
    "category": "Concept Art",
    "industries": [
      "Personal"
    ],
    "year": "2020",
    "description": "Cinematic R&D exploration.",
    "project": "cinematic-views-exploration",
    "items": [
      {
        "file": "images/concept_cinematic-explore_01.jpg",
        "name": "Cinematic View Explore 01"
      },
      {
        "file": "images/hardsurface_studio-props_01.jpg",
        "name": "Studio Props & Artifacts",
        "description": "Precision hard-surface prop study with realistic materials and dramatic lighting.",
        "category": "Hard Surface"
      },
      {
        "file": "images/concept_cinematic-explore_02.jpg",
        "name": "Cinematic View Explore 02"
      }
    ]
  },
  {
    "id": "018",
    "name": "Veritamorph Jukebox",
    "dcc": [
      "Cinema 4D"
    ],
    "renderer": "Redshift",
    "category": "Concept Art",
    "industries": [
      "Personal"
    ],
    "year": "2020",
    "description": "Fan art animation made for the Veritamorph band",
    "project": "veritamorph-jukebox",
    "items": [
      {
        "file": "images/concept_veritamorph-jukebox_01.jpg"
      },
      {
        "youtube": "https://youtu.be/ESg6NeaswM0",
        "name": "Veritamorph Jukebox Animation"
      }
    ]
  },
  {
    "id": "019",
    "name": "R&D Visuals",
    "dcc": [
      "3ds Max",
      "Cinema 4D"
    ],
    "renderer": "Corona",
    "category": "Concept Art",
    "industries": [
      "Personal"
    ],
    "year": "2020",
    "description": "Experimental R&D visualization.",
    "project": "r-d-visuals",
    "items": [
      {
        "file": "images/concept_abstract-metamaterial_01.jpg",
        "name": "Abstract Metamaterial",
        "dcc": [
          "3ds Max"
        ]
      },
      {
        "file": "images/concept_chromatic-luminescence_01.jpg",
        "name": "Logo pattern R&D",
        "description": "Vibrant artistic R&D pattern rendering.",
        "dcc": [
          "Cinema 4D"
        ],
        "renderer": "Redshift"
      },
      {
        "file": "images/concept_pop-art-pattern_01.jpg",
        "name": "Pop Art Pattern",
        "description": "Patterns exploration.",
        "dcc": [
          "Cinema 4D"
        ],
        "renderer": "Redshift"
      },
      {
        "file": "images/concept_pop-art-skull-tiles_01.jpg",
        "name": "Pop Art Skull Tiles",
        "description": "Patterns and materials exploration.",
        "dcc": [
          "Cinema 4D"
        ],
        "renderer": "Redshift"
      },
      {
        "file": "images/concept_monolithic-geometry_01.jpg",
        "name": "Monolithic Geometry",
        "description": "Materials and postproduction exploration.",
        "dcc": [
          "Cinema 4D"
        ],
        "renderer": "Redshift"
      },
      {
        "file": "images/product_typography-study_02.jpg",
        "name": "Typography And Materials Study 02",
        "description": "Typography pattern cinematic render exploration.",
        "category": "Product",
        "dcc": [
          "Cinema 4D"
        ],
        "renderer": "Redshift"
      },
      {
        "file": "images/concept_abstract-spatial-synthesis_01.jpg",
        "name": "Abstract Spatial Synthesis",
        "description": "Materials and patterns exploration.",
        "dcc": [
          "Cinema 4D"
        ],
        "renderer": "Redshift"
      },
      {
        "file": "images/product_typography-study_01.jpg",
        "name": "Typography & Material Study 01",
        "description": "Typographic 3D broadcast-style visualization.",
        "category": "Product",
        "dcc": [
          "Cinema 4D"
        ],
        "renderer": "Redshift"
      }
    ]
  }
];
