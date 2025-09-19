

const errModal = document.querySelector(".err-modal");
const closeBtn = document.querySelector(".close-btn");

// Add new latitude and longitude
// const newLatitude = document.getElementById("latitude");
// const newLongitude = document.getElementById("longitude");
// const submitBtn = document.getElementById("location-feed-form");

let map;
let circles = [];
const circleRadius = 100;

// const officelocation = [
//   // { lat: 25.267751276309003, lng: 51.54449054375891 }, 25.26754889765704, 51.544493201939076
//   { lat: 25.26754889765704, lng: 51.544493201939076 },
// ];


////////////// display all branch ////////////////////
const officelocation = [ { lat: 25.19730971247639,lng: 51.43093661663106 },
{ lat: 25.25055899087545,lng: 51.5520967116433 },
{ lat: 25.270331415948583,lng: 51.5431791368862 },
{ lat: 25.27669459205118,lng: 51.53790727034614 },
{ lat: 25.285298378013668,lng: 51.50838738743281 },
{ lat: 25.283142268663628,lng: 51.523121735974 },
{ lat: 25.27362826572934,lng: 51.41458783211794 },
{ lat: 25.270141588158708,lng: 51.53322977701928 },
{ lat: 25.279478435100035,lng: 51.527749477316995 },
{ lat: 25.26756531085451,lng: 51.54448125118593 },
{ lat: 25.174227551197387,lng: 51.456184085881205 },
{ lat: 25.26754889765704,lng: 51.544493201939076 },
{ lat: 25.280023400375775,lng: 51.536903439169734 },
{ lat: 25.26754889765704,lng: 51.544493201939076 },
];
////////////// display all branch ////////////////////


// ////////////// display all branch ////////////////////
// const assignedlocation_displayradius = [ { lat: 25.19730971247639,lng: 51.43093661663106 },
// ];
// ////////////// display all branch ////////////////////


// ////////////// display all branch ////////////////////
// const usercurrentlocation = default
// ];
// ////////////// display all branch ////////////////////




function initMap() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const pos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

       // pos = { lat: 19.12634568276213, lng: 73.1008125055114 };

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

          const addMarker = new google.maps.Marker({
            position: locat,
            map: map,
          });
        });

        const marker = new google.maps.Marker({
          position: pos,
          map: map,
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

          console.log(distance);
        };

        const isInOfficeRadius = circles.some((circle) => {
          const circleCenter = new google.maps.LatLng(circle.lat, circle.lng);
          const userPosition = new google.maps.LatLng(pos.lat, pos.lng);
          const distance =
            google.maps.geometry.spherical.computeDistanceBetween(
              userPosition,
              circleCenter
            );
          console.log(distance);
          return distance <= circleRadius;
        });

        console.log(isInOfficeRadius);

        if (!isInOfficeRadius) {
          errModal.classList.add("show-err");
        }
      },
      () => {
        console.log("The Geolocation service failed.");
      }
    );
  } else {
    // Browser doesn't support Geolocation
    console.log("Your browser doesn't support geolocation.");
  }
}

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
