import database from '@react-native-firebase/database';

export const simulateRiderMovement = (riderId = 'dummyRider1') => {
  let lat = 24.8607; // Starting latitude (Karachi example)
  let lng = 67.0011; // Starting longitude

  setInterval(() => {
    // Randomly change coordinates (simulate movement)
    lat += (Math.random() - 0.5) * 0.001;
    lng += (Math.random() - 0.5) * 0.001;

    database()
      .ref(`riders/${riderId}`)
      .update({ lat, lng })
      .then(() => console.log(`Updated rider to: ${lat}, ${lng}`));
  }, 5000); // update every 5 sec
};
