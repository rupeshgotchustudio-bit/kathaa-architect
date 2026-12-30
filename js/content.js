/* Portfolio content. Edit this file to add real projects.
   - categories: the filter buttons on the Projects page.
   - projects: one entry per project. Leave a field as '' to show a placeholder.
     Set sample:false once the entry describes a real project with real photos.
     featured:true shows it on the home page (first three are used).
   - cover / gallery: file names in assets/images without ".webp".
     Each needs name.webp and an entry in "images": [width, height]. */
window.DS_CONTENT = {
  "categories": [
    {
      "id": "residential",
      "label": "Residential"
    },
    {
      "id": "commercial",
      "label": "Commercial"
    },
    {
      "id": "infrastructure",
      "label": "Infrastructure"
    },
    {
      "id": "renovation",
      "label": "Renovation"
    }
  ],
  "projects": [
    {
      "slug": "sample-residence",
      "name": "Residential project name",
      "category": "residential",
      "cover": "house-b",
      "gallery": [
        "house-b",
        "house-c",
        "interior",
        "m-stone"
      ],
      "location": "",
      "year": "",
      "scope": "",
      "description": "",
      "sample": true,
      "featured": true
    },
    {
      "slug": "sample-commercial",
      "name": "Commercial project name",
      "category": "commercial",
      "cover": "office",
      "gallery": [
        "office",
        "office-b",
        "m-timber",
        "m-concrete"
      ],
      "location": "",
      "year": "",
      "scope": "",
      "description": "",
      "sample": true,
      "featured": true
    },
    {
      "slug": "sample-renovation",
      "name": "Renovation project name",
      "category": "renovation",
      "cover": "court",
      "gallery": [
        "court",
        "m-brick",
        "interior",
        "m-timber"
      ],
      "location": "",
      "year": "",
      "scope": "",
      "description": "",
      "sample": true,
      "featured": true
    },
    {
      "slug": "sample-infrastructure",
      "name": "Infrastructure project name",
      "category": "infrastructure",
      "cover": "bridge",
      "gallery": [
        "bridge",
        "frame",
        "m-concrete",
        "m-stone"
      ],
      "location": "",
      "year": "",
      "scope": "",
      "description": "",
      "sample": true,
      "featured": false
    },
    {
      "slug": "sample-house",
      "name": "Second residential project name",
      "category": "residential",
      "cover": "hero",
      "gallery": [
        "hero",
        "interior",
        "house-c",
        "m-timber"
      ],
      "location": "",
      "year": "",
      "scope": "",
      "description": "",
      "sample": true,
      "featured": false
    },
    {
      "slug": "sample-office",
      "name": "Second commercial project name",
      "category": "commercial",
      "cover": "office-b",
      "gallery": [
        "office-b",
        "office",
        "frame",
        "m-concrete"
      ],
      "location": "",
      "year": "",
      "scope": "",
      "description": "",
      "sample": true,
      "featured": false
    }
  ],
  "images": {
    "bridge": [
      600,
      366
    ],
    "court": [
      466,
      466
    ],
    "frame": [
      533,
      400
    ],
    "hero": [1680, 1005],
    "house-b": [1200, 900],
    "house-c": [900, 1125],
    "interior": [
      466,
      466
    ],
    "m-brick": [
      333,
      416
    ],
    "m-concrete": [
      333,
      416
    ],
    "m-stone": [
      333,
      416
    ],
    "m-timber": [
      333,
      416
    ],
    "office": [960, 1200],
    "office-b": [1200, 825]
  }
};
