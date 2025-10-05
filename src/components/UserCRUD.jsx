/* eslint-disable react-native/no-inline-styles */
import { View, Text, Alert, TextInput, TouchableOpacity, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';
// import { AdduserData, Deleteuser, getuserData, Updateuserdata } from '../Database/firestoreCRUD';
import { AdduserData, Deleteuser, getuserData, Updateuserdata } from '../Database/realtimeCRUD';


const UserCRUD = () => {
    const [email,setemail] = useState('');
    const [name,setname] = useState('');
    const [phone,setphone] = useState('');
    const [users,setusers] = useState([]);
    const [edit,setedit] = useState(null);

    const FetchUser = async()=>{
        try {
            const userlist = await getuserData();
            setusers(userlist);
        } catch (error) {
            Alert.alert('Error',error.message);
        }
    };
    useEffect(()=>{
        FetchUser();
    },[]);
    const handleSubmit = async ()=>{
        if(!name || !email || !phone){
            Alert.alert('Error','Please fill all enrtries');
            return;
        }
        const userdata = {name,email,phone};
        try {
            if(edit){
                await Updateuserdata(edit,userdata);
                Alert.alert('Success','User updated successfully');
            }
            else{
                await AdduserData(userdata);
                Alert.alert('Success','User added successfully');
            }
            setname('');
            setemail('');
            setphone('');
            FetchUser();
            setedit(null);
        } catch (error) {
             Alert.alert('Success',error.message);
        }
    };
    const handleDelete = async(id)=>{
        try {
        await Deleteuser(id);
        Alert.alert('Deleted','User delted successfully');
        FetchUser();
        } catch (error) {
            Alert.alert('error',error.message);
        }
    };
    const hadleEdit  = (user)=>{
        setname(user.name);
        setemail(user.email);
        setphone(user.phone);
        setedit(user.id);
    };
  return (
    <View className="flex-1 bg-gray-400 p-8">
        <View className="rounded-xl bg-white shadow-lg w-full mx-auto max-w-md p-8 ">
            <Text className="font-bold text-3xl text-teal-500 text-center mb-2">{edit ? 'Edit User' : 'Add User'}</Text>
            <TextInput
            placeholder="Name"
            value={name}
            onChangeText={setname}
            className="rounded-lg border border-gray-500 p-4 focus:border-blue-500 mb-2 w-full"
            />
            <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setemail}
            className="rounded-lg border border-gray-500 p-4 focus:border-blue-500 mb-2 w-full"
            keyboardType="email-address"
            />
            <TextInput
            placeholder="Phone"
            value={phone}
            onChangeText={setphone}
            className="rounded-lg border border-gray-500 p-4 focus:border-blue-500 mb-2 w-full"
            keyboardType="phone-pad"
            />
            <TouchableOpacity className="bg-blue-600 p-4 rounded-lg mb-2 w-full" onPress={handleSubmit}>
                <Text className="text-center text-white font-semibold text-lg">{edit ? 'Update' : 'Add'}User</Text>
            </TouchableOpacity>
        </View>
        <FlatList
        data={users}
        keyExtractor={item=>item.id}
        renderItem={({item})=>(
            <View className="bg-white rounded-lg shadow-lg w-full mx-auto mt-4 p-4 max-w-md flex-row justify-between items-center">
                <View>
                    <Text className="text-lg font-semibold text-gray-800  ">{item.name}</Text>
                    <Text className=" text-gray-800 ">{item.email}</Text>
                    <Text className=" text-gray-800  ">{item.phone}</Text>
                    </View>
                    <View className="flex-row">
                        <TouchableOpacity className="bg-green-500 p-2 mr-2 rounded-lg" onPress={()=>hadleEdit(item)}>
                            <Text>Edit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-red-500 p-2 mr-2 rounded-lg" onPress={()=>handleDelete(item.id)}>
                            <Text>Delte</Text>
                        </TouchableOpacity>
                    </View>
            </View>
        )}
        ListEmptyComponent={<Text className="text-center text-white mt-4">No user found</Text>}
        contentContainerStyle={{paddingBottom : 20}}
        />
    </View>
  );
};

export default UserCRUD;
