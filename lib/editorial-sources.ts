// Source pages and preview images reviewed on 2026-11-30.
// These are editorial illustrations, never representations of MEBAA facilities.
export const editorialSources = [
  {
    "id": "farmland",
    "title": "Beautiful green farm land in Eastern Ethiopia.jpg",
    "author": "Lemazelalem3",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Beautiful_green_farm_land_in_Eastern_Ethiopia.jpg",
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Beautiful_green_farm_land_in_Eastern_Ethiopia.jpg/1280px-Beautiful_green_farm_land_in_Eastern_Ethiopia.jpg",
    "width": 1280,
    "height": 720,
    "alt": "Green farmland and hills in Ethiopia"
  },
  {
    "id": "mitmita-preparation",
    "title": "Mitmita being made in mortar and pestle.jpg",
    "author": "Caffe Vita",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Mitmita_being_made_in_mortar_and_pestle.jpg",
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Mitmita_being_made_in_mortar_and_pestle.jpg/1280px-Mitmita_being_made_in_mortar_and_pestle.jpg",
    "width": 1280,
    "height": 960,
    "alt": "Traditional mitmita preparation using a stone mortar and pestle in southwestern Ethiopia"
  },
  {
    "id": "berbere-ingredients",
    "title": "BerbereOtherIngredients.JPG",
    "author": "Joe Castleman (Gyrofrog)",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:BerbereOtherIngredients.JPG",
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/BerbereOtherIngredients.JPG/1280px-BerbereOtherIngredients.JPG",
    "width": 1280,
    "height": 960,
    "alt": "Different spices arranged for traditional berbere preparation"
  },
  {
    "id": "port",
    "title": "Shipping containers on a quay, Port of Quebec.jpg",
    "author": "Wilfredor",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Shipping_containers_on_a_quay%2C_Port_of_Quebec.jpg",
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Shipping_containers_on_a_quay%2C_Port_of_Quebec.jpg/1280px-Shipping_containers_on_a_quay%2C_Port_of_Quebec.jpg",
    "width": 1280,
    "height": 853,
    "alt": "Shipping containers stacked at the Port of Quebec, general logistics illustration"
  },
  {
    "id": "food",
    "title": "Ethiopian Traditional Food.jpg",
    "author": "Tensu.12",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Ethiopian_Traditional_Food.jpg",
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Ethiopian_Traditional_Food.jpg/1280px-Ethiopian_Traditional_Food.jpg",
    "width": 1280,
    "height": 854,
    "alt": "Traditional Ethiopian dishes served on a plate beside a woven basket"
  },
  {
    "id": "carton",
    "title": "Cardbord box 001.jpg",
    "author": "Renmontom",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Cardbord_box_001.jpg",
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Cardbord_box_001.jpg/1280px-Cardbord_box_001.jpg",
    "width": 1280,
    "height": 945,
    "alt": "Open corrugated cardboard carton and flattened cardboard boxes"
  },
  {
    "id": "spice-bowls",
    "title": "Gewürze in Schalen.jpg",
    "author": "Perennis",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Gew%C3%BCrze_in_Schalen.jpg",
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Gew%C3%BCrze_in_Schalen.jpg/1280px-Gew%C3%BCrze_in_Schalen.jpg",
    "width": 1280,
    "height": 840,
    "alt": "Assorted ground and whole spices in bowls on woven cloth"
  },
  {
    "id": "shiro-meal",
    "title": "Enjera be shiro wot.jpg",
    "author": "Wiki teshager",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Enjera_be_shiro_wot.jpg",
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Enjera_be_shiro_wot.jpg/960px-Enjera_be_shiro_wot.jpg",
    "width": 960,
    "height": 1280,
    "alt": "Injera served with shiro sauce"
  }
] as const

export const allowedEditorialUrls: ReadonlySet<string> = new Set(editorialSources.map((item) => item.src))
