/* eslint-disable eol-last */
import {View, Text, ImageBackground, StyleSheet, Image} from 'react-native';
import React from 'react';
const ImageComponent = () => {
  const backgroundimage = {
    uri: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBw0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ8NDQ0NFREWFhURFRUYHSggGBolHRMVITEhJSkrLi4uFx8zODMsNygtLi4BCgoKDQ0OFRAPFS0dFR0rKysrKystLS0tLS0tKy0tLS0tLSstKystLSsrLS0rLS0tLSstLSsrLS0tKy0tKystLf/AABEIASkAqgMBEQACEQEDEQH/xAAaAAADAQEBAQAAAAAAAAAAAAAAAQIEAwUH/8QALBABAQABAgQFBAMAAwEAAAAAAAECAxEhMVFxBBIyQYEiYbHRcpGhQlLwE//EABkBAAMBAQEAAAAAAAAAAAAAAAABAgMEBf/EACkRAQEAAgIABgIBBQEBAAAAAAABAhEDMQQSITJBUSJxgRNCYZGxUjP/2gAMAwEAAhEDEQA/APir0UAEDIzBmRmDML0vVGvFPyicuneuqsk1FVEVFNNRTaNP0zs7eL2Rnl2ayTYRpqT2VJRDQA0ANADQA0GV5DYHCMwaiMAzAUTpo+qfLXin5ROXTtXTWaaimmosUmopu2jy7V1cF/Bnn2utiSQKwjTYlUpEZAAAAABmeTGpmAojAMwD0RqJ00ebbi9ycunauioTUU01FNFRTdNC8bPlt4e+tic3auqoIjiakypBJKhUjIAAABneU1CiMA1EZgGRmF6XqjXi90Tl0711Vmms6aaiqiKimMLtZf8A2wwy8uUos3GqvQYlS0aUmVI02EZUjSRgAAM7y2hmDURmAojABgsc/qx6bxGPJ+eOutncfStdelWBVnTTUU0VFUmoptOjlvPvODu4c/Nj/mMspqqrRKbE0ypGVI02EZEaSMAODzWhmDPRBRC2QrZOz0m6nRF5Po/Ki5Ws7lb2rREb0Zd5L1m72JfNJXJfS6KlQms6pNTTTWdM9LPy37XhVcWfky38DKbjU9BiVIJqTIjTYRlSNNJREHF5yzMBRIyz6Mss/pcxQzUAAAAGzwuW+O3T8PR8LnvDX05+SarrW9Qms6aamqiKzppqKbtoan/G/H6dPBy/23+EZ4/Md662abCoKpMiNNhGmpOUgpxedFhRC8ivQcXO1AAAAAAddDPy5fa8K24OTyZ7+EZ47jbXp1zpqKaaimioqk1FNNRTdtLX9sv7/bp4vEa9M/8AbPLD5jQ6976Zpo0ZJNNSZWEEg3B50aGoGCccptXPlNXTWVKTAAAAAAavD6u/03n7fp3eH5t/hl/DHkw+Y7V01kmoqk1FOJqKaaimmoqjx1MseV+PYYcueHtpXGXt30/ES8Lwv+V2cXiscvTL0rPLjs6dbHTUJIyqTIBnec1MyNQRq47zsz5Mdzasa4udoAAAAAAAGjS8R7Zf3+3XxeJ+M/8AbLLj+nd099M01NOJqKaaimmopprOmmpptPhtXf6bznLs7vC81y/DL+GXJj8x3sdlZpSZEbO4GhmAYMyZ88dq488fLdNcbuJSoAAAAAAAKwzs5X9Kxzyx6pWSu2OvPebdnRj4iX3RneP6XvLyrSZTLpOtJpU4moppqKcKoplhl5bL0pYZeXKZHZuaejXtuRNSZA2d57UGRmDhhz18eG/RlzY+m1YX1cHK1AAAAAAAAAAAAXjqXu0nJlO/VNxjpMpWsymSLNFSoTUVSainHpYcZO0/D2sLvHG/4jlvdFVSSWjZnntTMHD0DUBlN5YWWO5YN6Y3ntwAAAAAAAAAAAAAcEuidZd43l3No6KlQmopvQ0vTj/HH8PZ4vZj+o5cvdVVYIgyvPbGYMwaiMyYsud715uXddE6IjAAAAAAAAAAAAADpp+7Xj+UZKqqUTUU2/R9OP8AGPX4f/nj+nLn7qtqREbK8+NjUDMjMgAxZXe3u83K7trohEYAAAAAAAAAAAAAdNL3a8XyjJVXUpqKpt8Pd8J8x6nhrvjjn5J+VdW7MA2V57c1FswQUE6uW2NvxO6OXLy4WnjN1jec6AAAAAAAAAAAAAAAHbSnD5b8U/Fnl2dVSTUU2jweXPH5js8Hn3j/ACy5Z8tLuYgBmcLczIGDMmbxGe929p+XDz8nmup1G2GOo4sGgAAAAAAAAAAAAAADvp+mfP5dPH7Yyy7OnQmopjDLy2XoMMrhlMoLNzTfjlLN5yr18cplJZ05bNXRqJkmpj1/x5s5cHR5aqZzquZ4/ZaqouapOWvq7cJz/DDm5fL+M7Xhjv1rK4mwAAAAAAAAAAAAAAAAdtK8Ozp4rvHTLKeqqqkmoplUU16Gt5bx9N/z7teHnvHdX2pzw837a5qY/wDaf3HpTl4//UYeXL6efHjR1qi4SouJFxlFwxo3XLPDZjnhcVy7ShQAAAAAAAAAAAAAACsctjxyuN3Cs26zOV0TPGs/LYKdCazppqKZJNo8RoeX6seXvOjt8R4fyflj1/xlhnv0vbjHNGiouJVFwhlN5YMpuaE9GdyNgAAAAAAAAAAAAAAAA66Ol5uN5T/W3Dxee7vSMstNNxnSO64z6Y7qbpzoi8eP0cyqbpT7ovDifmpf/Gdan+hj9n562vUc7Dr6flv2vGfp5PPxf08vTqunDLzRERDVFwlRcJmcTYAAAAAAAAAAAAAABWGO9kVhjcrJCt1G3GSTaPSkmM1HPbsAiIyIAtqaXewcvE47437cXP4nDzcd+4vjuqxx5kdCo0iTt4VVupQzuRqAAAAAAAAAAAAAAA0eGx534jr8Nj3ky5L8O7pZERkQIlAg1PQYFYVm5oPOjxevR1qioQzvCnn7aMe3FztAAAAAAAAAAAAAAAGzRm2M7PQ4prCMMu1LSRAiUVIEnYbHosAZPOz9WXe/l4ufpnl+6651BBAM+R5+0TtyYNAAAAAAAAAAAAAAAGzT9M7R6HH7I58u6aiIlFSBJAINcejGJqJ52p6sv5Zfl4vJ78v3f+urHqCFDNfaXKzZhZqtJSIwAAAAAAAAAAAAA06F+ns7OC7wY5z1W1IqQJIIgCNqj0oxVKZPP1vXl3rxub05Mv26cfbCiYaouEdm6rJey3pzy077cWV4rOlzKIZqAAAAAAAAAAAAddDLjt1bcGWrr7RnHa11MySCIAjIg1R6LFUqiYvFY7Z79ZK8vxeOuTf26OO/i5xhFKi4SouEqLhHtLzivLMu4UtiMtCe127s8vDz+2q8/wBuWeFnOfpz5YZY9xcylSlQAAAAAAAOUS6uyaJd5u7ZlubY60AARkQIg1PRZHDhI8Rp+acOc5fpj4ji/qY+ncXhlqsUeXG6ouEqLiVRcJUXCXFwqqLJx1NDfjjwvT2YcnhpfXBePJ9s9mziss9K1IGAAAAAA6aWXt/Tbiy+EZT5dWyCIERgg0x6LIzJUqoTnq6My48r16sOXw+PJ6z0q8c7GfLTyx5zh1nJw58WeHcaTKXooUOnFwlRcKri4lUXCVFwnPW0vNN56p/v2Zc3DM5ue5WGev0xvOdAAAAAAByiehO0u7ql3NswARAEGiV6MZqhkaiVDhKhk46uhLxx4Xp7VzcvhpfXDtpjn8VncnrO2ioqEqLhKi4mqi4So0hM3itPa+ae/Pu4fFcer5p8tuPLfozuRqAAAAAA66fJtx9M8u1LIiMkhoj0mdVDScUFQ0nDlCoonPW0t+M5/lhzcXm9Z2rHLXpWaOKNVRcJUXCq4uEcXEjUx82NnX8jkx8+FxPG6u3nvIdQAAAAOTc5jaVrrJs3k0gFsEQBG7x6TM4aaqVRKhkcMjlUSoYZ9fDa7z3593Hz8er5p1WmF+HOMYtcXEqi4SouEqLiWHXx2yvfd5fNj5eSx1YXcjmyUuYXsucdTcoqYRpMJE7pqIJMiBEYIO704zOGSoZHKZKhkcMlRRDKbyzqWWPmlgl16sjztauq3OLhLi4VVFxKouEzeJx3yn3ji8ThbnP8xtx38SmMiZjJ0LdgwCBJMiBEYIEQaHqRmADMlSmSoZGZHKcJUUThrza79fy4+fHWW/trhfREZQ1RpCqoqEqNIlGv7fLHn+F4OLBZEARkkERggRAiNperGQAACoZHDhKhkZkqK2SNefT2rHxE3jv6Vh24RyxoqLhLi4lUXCc9f2Zc/UVg5OdZJMiBEYIEQIjJOzanrxiAAAcAOGVVKaThg1EeXGWfYs5vGwTtljz41VFwlxpCqoqJRr+3yz5vhWDi5mhECIwQIjJNoIjIG1vXjAAAAAGAcMqqVSThkqGGV53VaqioSo0hKioTnr+3yy5vhWDk51kRggRGSbQRGQMANb14wAAAAAgCjKnDSqGDUTNlzvevPy91anBAqNIlcXCc9f27MebuLwcnOsiBAEkyTQAogAA//9k=',
  };
  const foreimage = {
    uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5daBFGYOb8Ivq2QfqryYGbK4b-mHB0iMR7w&s',
  };
  const remoteimage = {
    uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStz_rGi3CFtaiBor-qws5X7UkSi7e2Flo3Eg&s',
  };
  return (
    <ImageBackground
      source={backgroundimage}
      style={styles.backround}
      resizeMode="cover">
      <View style={styles.content}>
        <Text style={styles.Text}>React Native</Text>
        <Image source={foreimage} style={styles.Image} resizeMode="cover" />
        <Image source={remoteimage} style={styles.Image} resizeMode="cover" />
      </View>
    </ImageBackground>
  );
};

export default ImageComponent;
const styles = StyleSheet.create({
  backround: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 20,
    backgroundColor: 'darkgray',
    borderRadius: 10,
  },
  Image: {
    borderRadius: 10,
    marginTop: 10,
    width: 200,
    height: 200,
  },
  Text: {
    fontSize: 17,
    color: 'black',
  },
});
