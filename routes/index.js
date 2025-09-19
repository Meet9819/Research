let map;

const desiredLocations = [
  { lat: 19.01634568276213, lng: 73.1008125055114 },
  { lat: 19.031830940090945, lng: 73.10559804028282 },
  { lat: 19.03716792776203, lng: 73.11137664144649 },
  { lat: 19.03817792776203, lng: 73.11638664144649 },
  { lat: 19.032130940090945, lng: 73.12159904028282 },
  { lat: 19.02724568276213, lng: 73.1458425055114 },
];

const locationCoordinates = [
  { lat: 19.016415219035295, lng: 73.10016329275261 },
  { lat: 19.031918191519594, lng: 73.10569626563033 },
  { lat: 19.037123486329133, lng: 73.111581679736 },
  { lat: 19.03897480969294, lng: 73.1150267275394 },
  { lat: 19.0326248370877, lng: 73.1216940330855 },
  { lat: 19.02688529919352, lng: 73.14596903308548 },
  // { lat: 19.03975382958894, lng: 73.07742907606247 },
];

async function initMap() {
  const { Map } = await google.maps.importLibrary("maps");

  map = new Map(document.getElementById("map"), {
    center: { lat: 19.031830940090945, lng: 73.10359357336515 },
    zoom: 14,
  });

  drawPathOnMap(desiredLocations);
}

const drawPathOnMap = async (allLocations) => {
  const icons = [
    await pinSymbol("#1FE917"),
    await pinSymbol("#E81F25"),
    await pinSymbol("#1FE917"),
    await pinSymbol("#E81F25"),
    await pinSymbol("#1FE917"),
    await pinSymbol("#E81F25"),
  ];
  const labels = allLocations.map((_, ind) => `${ind + 1}`);

  const directionsService = new google.maps.DirectionsService();
  const origin = allLocations[0];
  const destination = allLocations[allLocations.length - 1];
  const waypoints = [];
  for (let i = 1; i < allLocations.length - 1; i++) {
    waypoints.push({ location: allLocations[i], stopover: true });
  }

  const request = {
    origin,
    destination,
    waypoints,
    optimizeWaypoints: true,
    travelMode: google.maps.TravelMode.WALKING,
  };

  directionsService.route(request, function (response, status) {
    if (status == google.maps.DirectionsStatus.OK) {
      const directionsRenderers = [];
      for (let i = 0; i < response.routes[0].legs.length; i++) {
        const directionsRenderer = new google.maps.DirectionsRenderer({
          suppressMarkers: true,
          polylineOptions: {
            strokeColor: "#23B5F4",
            strokeWeight: 4,
          },
          map,
        });

        directionsRenderers.push(directionsRenderer);
      }

      for (let i = 0; i < allLocations.length; i++) {
        const marker = new google.maps.Marker({
          position: allLocations[i],
          icon: icons[i],
          label: {
            text: labels[i],
            color: "white",
            fontSize: "16px",
            fontWeight: "bold",
          },
          map,
          title: "Madan Kumar, " + (i + 1),
        });
      }

      for (let i = 0; i < directionsRenderers.length; i++) {
        // Set the directions result to the directions renderer object
        directionsRenderers[i].setDirections(response);
      }

      const route = response.routes[0];
      const distance = route.legs[0].distance.text;
      const duration = route.legs[0].duration.text;
      const order = response.routes[0].waypoint_order;

      // alert(
      //   "The shortest route is " +
      //     distance +
      //     " long and takes " +
      //     duration +
      //     " to walk. The order of waypoints is " +
      //     order
      // );
    }
  });
};

async function pinSymbol(color) {
  return {
    path: "M 0,0 C -2,-20 -10,-22 -10,-30 A 10,10 0 1,1 10,-30 C 10,-22 2,-20 0,0 z",
    fillColor: color,
    background: "white",
    fillOpacity: 1,
    strokeColor: "#000",
    strokeWeight: 1,
    scale: 1,
    labelOrigin: new google.maps.Point(0, -29),
  };
}

initMap();
