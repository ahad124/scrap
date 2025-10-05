/* eslint-disable eol-last */
import firestore from '@react-native-firebase/firestore';

export const AdduserData = async (userData)=>{
    try {
        await firestore().collection('users').add(userData);
        console.log('user added successflly');
    } catch (error) {
        console.error('Error adding user',error);
    }
};
export const getuserData = async ()=>{
    try {
        const usersSnapsots = await firestore().collection('users').get();
        const users = usersSnapsots.docs.map(doc=>({id:doc.id, ...doc.data()}));
        console.log('Fetched Data ',users);
        return users;
    } catch (error) {
        console.error('Error adding user',error);
    }
};
export const Updateuserdata = async (id,updatedData)=>{
    try {
        await firestore().collection('users').doc(id).update(updatedData);
        console.log('user updated successflly');
    } catch (error) {
        console.error('Error adding user',error);
    }
};
export const Deleteuser = async (id)=>{
    try {
        await firestore().collection('users').doc(id).delete();
        console.log('user deleted successflly');
    } catch (error) {
        console.error('Error deleting user',error);
    }
};