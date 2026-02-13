var simplemaps_countrymap_mapdata={
  main_settings: {
   //General settings
    width: "600", //'700' or 'responsive'
    background_color: "#FFFFFF",
    background_transparent: "yes",
    border_color: "000000",
    
    //State defaults
    state_description: "State description",
    state_color: "#88A4BC",
    state_hover_color: "#3B729F",
    state_url: "",
    border_size: 1.5,
    all_states_inactive: "no",
    all_states_zoomable: "yes",
    
    //Location defaults
    location_description: "Location description",
    location_url: "",
    location_color: "#FF0067",
    location_opacity: 0.8,
    location_hover_opacity: 1,
    location_size: 25,
    location_type: "square",
    location_image_source: "frog.png",
    location_border_color: "#FFFFFF",
    location_border: 2,
    location_hover_border: 2.5,
    all_locations_inactive: "no",
    all_locations_hidden: "no",
    
    //Label defaults
    label_color: "#ffffff",
    label_hover_color: "#ffffff",
    label_size: "30",
    label_font: "Arial",
    label_display: "auto",
    label_scale: "yes",
    hide_labels: "no",
    hide_eastern_labels: "no",
   
    //Zoom settings
    zoom: "yes",
    manual_zoom: "yes",
    back_image: "no",
    initial_back: "no",
    initial_zoom: "-1",
    initial_zoom_solo: "no",
    region_opacity: 1,
    region_hover_opacity: 0.6,
    zoom_out_incrementally: "yes",
    zoom_percentage: 0.99,
    zoom_time: 0.5,
    
    //Popup settings
    popup_color: "white",
    popup_opacity: 0.9,
    popup_shadow: 1,
    popup_corners: 5,
    popup_font: "12px/1.5 Verdana, Arial, Helvetica, sans-serif",
    popup_nocss: "no",
    
    //Advanced settings
    div: "map",
    auto_load: "yes",
    url_new_tab: "no",
    images_directory: "default",
    fade_time: 0.1,
    link_text: "View Website",
    popups: "detect",
    state_image_url: "",
    state_image_position: "",
    location_image_url: "",
    border_hover_color: "000000"
  },
  state_specific: {
    INAN: {
      name: "Andaman and Nicobar",
      color: "#4473e8",
      hover_color: "#1d1699",
      description: "Indian Union Territory in the Bay of Bengal."
    },
    INAP: {
      name: "Andhra Pradesh",
      color: "#31e6d7",
      hover_color: "#16998f",
      description: "\"Rice bowl\" of India"
    },
    INAR: {
      name: "Arunachal Pradesh",
      color: "#ff0000",
      hover_color: "#c80f0f",
      description: "\"Land of the dawn-lit-Mountains\""
    },
    INAS: {
      name: "Assam",
      color: "#ffff00",
      hover_color: "#bfbd34",
      description: "Referred as \"Mini India\""
    },
    INBR: {
      name: "Bihar",
      color: "#ff5d00",
      hover_color: "#a54e10",
      description: "Birthplace of Buddhism and Jainism."
    },
    INCH: {
      name: "Chandigarh",
      color: "00000",
      hover_color: "#a54e10",
      description: "One of the India's first \"Post-Independence\" planned cities."
    },
    INCT: {
      name: "Chhattisgarh",
      color: "#3165e6",
      hover_color: "#384f8b",
      description: "Famous for waterfalls."
    },
    INDH: {
      name: "Dādra and Nagar Haveli and Damān and Diu",
      color: "#f191df",
      hover_color: "#c80f0f",
      description: "Indian Union Territory"
    },
    INDL: {
      name: "Delhi",
      color: "#f35270",
      hover_color: "#c80f0f",
      description: "\"Heart of India\""
    },
    INGA: {
      name: "Goa",
      color: "#7879d5",
      hover_color: "#1d1699",
      description: "\"Pearl of the Orient\""
    },
    INGJ: {
      name: "Gujarat",
      color: "#6cf352",
      hover_color: "#1ea74e",
      description: "\"Indus Valley Civilisation\""
    },
    INHP: {
      name: "Himachal Pradesh",
      color: "#fe3666",
      hover_color: "#c4325e",
      description: "\"Snowy Slopes\""
    },
    INHR: {
      name: "Haryana",
      color: "#63e063",
      hover_color: "#1ea74e",
      description: "\"Milk Pail of India\""
    },
    INJH: {
      name: "Jharkhand",
      color: "#ec32c8",
      hover_color: "#aa23ce",
      description: "\"Land of Forests\""
    },
    INJK: {
      name: "Jammu and Kashmir",
      color: "#f19139",
      hover_color: "#d95318",
      description: "\"Switzerland of India\""
    },
    INKA: {
      name: "Karnataka",
      color: "#e63531",
      hover_color: "#c80f0f",
      description: "\"Land of Black Soil\""
    },
    INKL: {
      name: "Kerala",
      color: "#e540ec",
      hover_color: "#a924cc",
      description: "\"God's Own Country\""
    },
    INLA: {
      name: "Ladakh",
      color: "#00ff00",
      hover_color: "#1ea74e",
      description: "\"Land of High Passes\""
    },
    INLD: {
      name: "Lakshadweep",
      color: "#ea3222",
      hover_color: "#a54e10",
      description: "Indian Union Territory"
    },
    INMH: {
      name: "Maharashtra",
      color: "#f544c9",
      hover_color: "#bf30e4",
      description: "\"Gateway of India\""
    },
    INML: {
      name: "Meghalaya",
      color: "#27920a",
      hover_color: "#70ea0f",
      description: "\"Abode of Clouds\""
    },
    INMN: {
      name: "Manipur",
      color: "#f36412",
      hover_color: "#a54e10",
      description: "\"Jewel of India\""
    },
    INMP: {
      name: "Madhya Pradesh",
      color: "#ecf705",
      hover_color: "#bfbd34",
      description: "\"Tiger state of India\""
    },
    INMZ: {
      name: "Mizoram",
      color: "#4473e8",
      hover_color: "#1d1699",
      description: "\"The Land of the Hill People\""
    },
    INNL: {
      name: "Nagaland",
      color: "#09d1f3",
      hover_color: "#1d1699",
      description: "\"Land of the Nagas\""
    },
    INOR: {
      name: "Orissa",
      color: "#e63531",
      hover_color: "#c80f0f",
      description: "\"Land of the Lord Jagannath\""
    },
    INPB: {
      name: "Punjab",
      color: "#f7f53d",
      hover_color: "#ecd010",
      description: "\"Land of Five Waters\""
    },
    INPY: {
      name: "Puducherry",
      color: "#000000",
      hover_color: "#a54e10",
      description: "Indian Union Territory"
    },
    INRJ: {
      name: "Rajasthan",
      color: "#f17a0c",
      hover_color: "#a54e10",
      description: "\"Land of Rajas\""
    },
    INSK: {
      name: "Sikkim",
      color: "#ec32c8",
      hover_color: "#780c7c",
      description: "\"The Hidden Valley of Rice\""
    },
    INTG: {
      name: "Telangana",
      color: "#3ca84a",
      hover_color: "#107628",
      description: "\"Land of three lingas\""
    },
    INTN: {
      name: "Tamil Nadu",
      color: "#ef9758",
      hover_color: "#a54e10",
      description: "\"Land of Temples\""
    },
    INTR: {
      name: "Tripura",
      color: "#ea094c",
      hover_color: "#c80f0f",
      description: "\"Seven Sister States\""
    },
    INUP: {
      name: "Uttar Pradesh",
      color: "#7279ef",
      hover_color: "#463fbf",
      description: "\"Heartland of India\""
    },
    INUT: {
      name: "Uttarakhand",
      color: "#ff00ff",
      hover_color: "#b71cab",
      description: "It is mountainous state in Northern India, known as \"Devbhoomi\"(Land of the Gods)"
    },
    INWB: {
      name: "West Bengal",
      color: "#63e063",
      hover_color: "#1ea74e",
      description: "Famous of \"Durga Pooja\""
    }
  },
  locations: {
    "0": {
      name: "New Delhi",
      lat: "28.6",
      lng: "77.2",
      description: "Capital of India"
    }
  },
  labels: {
    INAN: {
      name: "Andaman and Nicobar",
      parent_id: "INAN"
    },
    INAP: {
      name: "Andhra Pradesh",
      parent_id: "INAP"
    },
    INAR: {
      name: "Arunachal Pradesh",
      parent_id: "INAR"
    },
    INAS: {
      name: "Assam",
      parent_id: "INAS"
    },
    INBR: {
      name: "Bihar",
      parent_id: "INBR"
    },
    INCH: {
      name: "Chandigarh",
      parent_id: "INCH"
    },
    INCT: {
      name: "Chhattisgarh",
      parent_id: "INCT"
    },
    INDH: {
      name: "Dādra and Nagar Haveli and Damān and Diu",
      parent_id: "INDH"
    },
    INDL: {
      name: "Delhi",
      parent_id: "INDL"
    },
    INGA: {
      name: "Goa",
      parent_id: "INGA"
    },
    INGJ: {
      name: "Gujarat",
      parent_id: "INGJ"
    },
    INHP: {
      name: "Himachal Pradesh",
      parent_id: "INHP"
    },
    INHR: {
      name: "Haryana",
      parent_id: "INHR"
    },
    INJH: {
      name: "Jharkhand",
      parent_id: "INJH"
    },
    INJK: {
      name: "Jammu and Kashmir",
      parent_id: "INJK"
    },
    INKA: {
      name: "Karnataka",
      parent_id: "INKA"
    },
    INKL: {
      name: "Kerala",
      parent_id: "INKL"
    },
    INLA: {
      name: "Ladakh",
      parent_id: "INLA"
    },
    INLD: {
      name: "Lakshadweep",
      parent_id: "INLD"
    },
    INMH: {
      name: "Maharashtra",
      parent_id: "INMH"
    },
    INML: {
      name: "Meghalaya",
      parent_id: "INML"
    },
    INMN: {
      name: "Manipur",
      parent_id: "INMN"
    },
    INMP: {
      name: "Madhya Pradesh",
      parent_id: "INMP"
    },
    INMZ: {
      name: "Mizoram",
      parent_id: "INMZ"
    },
    INNL: {
      name: "Nagaland",
      parent_id: "INNL"
    },
    INOR: {
      name: "Orissa",
      parent_id: "INOR"
    },
    INPB: {
      name: "Punjab",
      parent_id: "INPB"
    },
    INPY: {
      name: "Puducherry",
      parent_id: "INPY"
    },
    INRJ: {
      name: "Rajasthan",
      parent_id: "INRJ"
    },
    INSK: {
      name: "Sikkim",
      parent_id: "INSK"
    },
    INTG: {
      name: "Telangana",
      parent_id: "INTG"
    },
    INTN: {
      name: "Tamil Nadu",
      parent_id: "INTN"
    },
    INTR: {
      name: "Tripura",
      parent_id: "INTR"
    },
    INUP: {
      name: "Uttar Pradesh",
      parent_id: "INUP"
    },
    INUT: {
      name: "Uttarakhand",
      parent_id: "INUT"
    },
    INWB: {
      name: "West Bengal",
      parent_id: "INWB"
    }
  },
  legend: {
    entries: []
  },
  regions: {}
};