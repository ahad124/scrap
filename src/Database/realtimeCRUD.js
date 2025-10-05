/* eslint-disable eol-last */
import database from '@react-native-firebase/database';
import storage from '@react-native-firebase/storage';


// Upload image and get URL
const uploadImageAndGetUrl = async (localPath, userId) => {
  const reference = storage().ref(`/users/${userId}.jpg`);
  await reference.putFile(localPath);
  return await reference.getDownloadURL();
};

// Add user with image
export const AdduserData = async (usersData, localImagePath) => {
  try {
    const newRef = database().ref('/users').push();
    const imageUrl = await uploadImageAndGetUrl(localImagePath, newRef.key);
    await newRef.set({ ...usersData, avatar: imageUrl });
    console.log('User added successfully');
  } catch (error) {
    console.error('Error', error);
  }
};
export const getuserData = async ()=>{
    try {
        const snapshot = await database().ref('/users').once('value');
        const usersData = snapshot.val() ? Object.entries(snapshot.val()).map(([id,data])=>({id,...data})) : [];
        console.log('Fetched users successfully',usersData);
        return usersData;
    } catch (error) {
        console.error('Error' , error);
    }
};
export const Updateuserdata = async (id,updatedData) =>{
    try {
        await database().ref(`/users/${id}`).update(updatedData);
        console.log('User Updated successfully');
    } catch (error) {
        console.error('Error' , error);
    }
};
export const Deleteuser = async (id) =>{
    try {
        await database().ref(`/users/${id}`).remove();
        console.log('User Deleted successfully');
    } catch (error) {
        console.error('Error' , error);
    }
};