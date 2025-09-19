const errModal = document.querySelector(".err-modal");
const closeBtn = document.querySelector(".close-btn");

const employeeLatitude = document.getElementById("employee-lat");
const employeeLongitude = document.getElementById("employee-lng");

const assignedLocationLatitude = document.getElementById("assigned-lat");
const assignedLocationLongitude = document.getElementById("assigned-lng");
const submitLocation = document.getElementById("submit-btn");
const enableLocation = document.getElementById("turn-on-location");

// Add new latitude and longitude
// const newLatitude = document.getElementById("latitude");
// const newLongitude = document.getElementById("longitude");
// const submitBtn = document.getElementById("location-feed-form");

let map;
let circles = [];
const circleRadius = 100;

////////////// display all branch ////////////////////


 let officelocation = [];

const fetchDataFromAPI = async () => {
  try {
    const response = await fetch(
      "https://robustremedy.com/superadmin/api/allbranchlocation.php"
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

    officelocation = data.map((item) => ({
      lat: parseFloat(item.locationlatitude),
      lng: parseFloat(item.locationlongitude),
      hoverTitle: item.branchname_english,
      prefixContent: item.prifix,
    }));

    initMap();

  } catch (error) {
    console.error("Fetch Error:", error);
  }
};



////////////// display all branch ////////////////////

// ////////////// display all branch ////////////////////
// const assignedlocation_displayradius = [ { lat: 25.19730971247639,lng: 51.43093661663106 },
// ];
// ////////////// display all branch ////////////////////

// ////////////// display all branch ////////////////////
// const usercurrentlocation = default
// ];
// ////////////// display all branch ////////////////////

let assignedLocation = {
  lat: parseFloat(assignedLocationLatitude.value),
  lng: parseFloat(assignedLocationLongitude.value),
};

const greenMarker = "curretn-location.png"; // 36 x 36
const blueMarker = "pharamcy-icon.png"; // 36 x 36
const redMarker = "assigned.png"; // 36 x 36

fetch("https://robustremedy.com/superadmin/api/allbranchlocation.php")
  .then((res) => {
    if (!res.ok) {
      throw new Error("Network response was not ok");
    }
    return res.json();
  })
  .then((data) => {
    console.log("Data:", data);
   // empty(officelocation);
    for (const item of data) {
      officelocation.push({
        lat: item.locationlatitude,
        lng: item.locationlongitude,
        hoverTitle: item.branchname_english,
        prefixContent: item.prifix,
      });
    }
    initMap();
  })
  .catch((error) => {
    console.error("Fetch Error:", error);
  });

function initMap() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const pos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        // const pos = {
        //   lat : 25.27362826572934,
        //   lng : 51.41458783211794,
        // };

        employeeLatitude.value = pos.lat;
        employeeLongitude.value = pos.lng;

        map = new google.maps.Map(document.getElementById("map"), {
          zoom: 15,
          center: pos,
        });

        officelocation.forEach((locat) => {
          const newCircle = new google.maps.Circle({
            strokeColor: "#000",
            strokeOpacity: 0.8,
            strokeWeight: 2,
            fillColor: "#000",
            fillOpacity: 0.35,
            map: map,
            center: locat,
            radius: circleRadius,
          });
          circles.push(locat);

          const contentString = `
            <div>${locat.prefixContent}</div>
            <div>${locat.hoverTitle}</div>
          `;

          const infowindow = new google.maps.InfoWindow({
            content: contentString,
            ariaLabel: locat.hoverTitle,
          });

          const addMarker = new google.maps.Marker({
            position: locat,
            map: map,
            icon: compareLocations(assignedLocation, locat)
              ? redMarker
              : blueMarker,
            title: compareLocations(assignedLocation, locat)
              ? `Your's assigned Location: ${locat.hoverTitle}`
              : locat.hoverTitle,
          });

          addMarker.addListener("click", () => {
            infowindow.open({
              anchor: addMarker,
              map,
            });
          });

        });

        const marker = new google.maps.Marker({
          position: pos,
          map: map,
          icon: greenMarker,
          title: "You are here",
        });

        const getDistance = () => {
          const circleCenter1 = new google.maps.LatLng(
            circles[0].lat,
            circles[0].lng
          );
          const circleCenter2 = new google.maps.LatLng(
            circles[2].lat,
            circles[2].lng
          );
          const distance =
            google.maps.geometry.spherical.computeDistanceBetween(
              circleCenter1,
              circleCenter2
            );
        };

        // const isInOfficeRadius = circles.some((circle) => {
        //   const circleCenter = new google.maps.LatLng(circle.lat, circle.lng);
        //   const userPosition = new google.maps.LatLng(pos.lat, pos.lng);
        //   const distance =
        //     google.maps.geometry.spherical.computeDistanceBetween(
        //       userPosition,
        //       circleCenter
        //     );
        //   return distance <= circleRadius;
        // });

        const isInOfficeRadius = isWorkingAtAssignedLocation(pos, assignedLocation);

        console.log(isInOfficeRadius);

        if (!isInOfficeRadius) {
          errModal.classList.add("show-err");
          console.log("You are not in office radius");
        }else {
          console.log("You are in office radius");
          errModal.classList.remove("show-err");
        }

        
        enableLocation.classList.add("hidden-locator");
      },
      () => {
        console.log("The Geolocation service failed.");
        enableLocation.classList.remove("hidden-locator");
      }
    );
  } else {
    // Browser doesn't support Geolocation
    console.log("Your browser doesn't support geolocation.");
  }
}

const compareLocations = (loc1, loc2) => {
  const coodinates1 = new google.maps.LatLng(loc1.lat, loc1.lng);
  const coodinates2 = new google.maps.LatLng(loc2.lat, loc2.lng);
  return coodinates1.equals(coodinates2);
};

submitLocation.addEventListener("click", () => {
  assignedLocation = {
    lat: assignedLocationLatitude.value,
    lng: assignedLocationLongitude.value,
  };
  initMap();
});

closeBtn.addEventListener("click", () => {
  errModal.classList.remove("show-err");
});

// submitBtn.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const val1 = newLatitude.value;
//   const val2 = newLongitude.value;
//   officelocation.push({ val1, val2 });
// });

// const something = () => {
//   const center = { lat: 19.031830940090945, lng: 73.10359357336515 };
//   const radius = 3215.031928334;
// };

const isWorkingAtAssignedLocation = (currLocation, workASsignLocation) => {
  const p1 = new google.maps.LatLng(currLocation.lat, currLocation.lng);
  const p2 = new google.maps.LatLng(
    workASsignLocation.lat,
    workASsignLocation.lng
  );
  const distance = google.maps.geometry.spherical.computeDistanceBetween(
    p1,
    p2
  );
  return distance <= circleRadius;
};
 
fetchDataFromAPI();













