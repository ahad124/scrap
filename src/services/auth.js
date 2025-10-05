/* eslint-disable eol-last */
import auth from '@react-native-firebase/auth';

export const Registeruser = async (email, password) => {
  try {
    const userCredential = await auth().createUserWithEmailAndPassword(email, password);

    // Send verification
    if (userCredential?.user) {
      await userCredential.user.sendEmailVerification();
    }

    // ✅ return the whole credential
    return userCredential;
  } catch (error) {
    let errormessage;
    switch (error.code) {
      case 'auth/email-already-in-use':
        errormessage = 'This email is already in use. Please use a different email.';
        break;
      case 'auth/invalid-email':
        errormessage = 'This email is invalid. Please use a different email.';
        break;
      case 'auth/weak-password':
        errormessage = 'This password is too weak. Please use a stronger password.';
        break;
      default:
        errormessage = 'An unknown error occurred';
        break;
    }
    throw new Error(errormessage);
  }
};
export const LoginUser = async (email, password)=>{
    try {
        const userCredentials = await auth().signInWithEmailAndPassword(email,password);
        const user = userCredentials.user;
        return{user,emailVerified: user.emailVerified};
    } catch (error) {
        let errormessage;
        switch (error.code) {
            case 'auth/wrong-password':
                errormessage = 'Incorect Password';
                break;
            case 'auth/user-not-found':
                errormessage = 'Email not verified';
                break;
            default:
                errormessage = 'An unknown error occured';
                break;
        }
        throw new Error(errormessage);
    }
};
export const Resetpassword = async (email)=>{
    try {
        await auth().sendPasswordResetEmail(email);
    } catch (error) {
        let errormessage;
        switch (error.code) {
            case 'auth/Invalid-email':
                errormessage = 'Incorect Email';
                break;
            case 'auth/user-not-found':
                errormessage = 'Email not verified';
                break;
            default:
                errormessage = 'An unknown error occured';
                break;
        }
        throw new Error(errormessage);
    }
};