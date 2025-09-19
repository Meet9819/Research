# Make the below changes in the map.js

## Want to change the radius of different circles
const circleRadius = 200; // here the radius of all circles is set to 200 meters you can change accordingly

## Want to add new officeLocations on the map
const officelocation = [
  { lat: 19.031830940090945, lng: 73.10059804028282 },
  { lat: 19.02634568276213, lng: 73.1008125055114 },
  { lat: 19.03716792776203, lng: 73.10737664144649 },
];

Add the office location lat and lng in the above place

# Want to add some logic when A user is outside the desired radius
if (!isInOfficeRadius) {
    errModal.classList.add("show-err");
    // Write the logic here
}

For user not in office radius you can write the logic in the above if statement
And for the users inside the office radius you can use else statement and write the logic.