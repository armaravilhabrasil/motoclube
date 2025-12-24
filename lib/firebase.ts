/* eslint-disable @typescript-eslint/no-explicit-any */
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, sendPasswordResetEmail, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, getFirestore, query, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { getDownloadURL, getStorage, ref, uploadString } from "firebase/storage";

// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAihFvcZro_r2J74qxLizdL_NAKqSafo88",
  authDomain: "assas-432ce.firebaseapp.com",
  projectId: "assas-432ce",
  storageBucket: "assas-432ce.appspot.com",
  messagingSenderId: "331016100320",
  appId: "1:331016100320:web:e550f6377b957d1ee37385"
};

// const firebaseConfig = {
//   apiKey: "AIzaSyDdZfFu9yTwGhHpQCgq4LEx8Vn89G9x3QA",
//   authDomain: "uecal-bafd2.firebaseapp.com",
//   databaseURL: "https://uecal-bafd2-default-rtdb.firebaseio.com",
//   projectId: "uecal-bafd2",
//   storageBucket: "uecal-bafd2.appspot.com",
//   messagingSenderId: "732721849653",
//   appId: "1:732721849653:web:00dbbcbe695f27a258d87c"
// };

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);


//TODO Las FUNCIONES DEL AUTH //

//?CREAR NUEVO USUARIO///
export const createUser = async(user: {email: string, password:string}) => {
    return await createUserWithEmailAndPassword(auth, user.email, user.password)
}

//??ENTRAR CON EMAIL & CONTRASEÑA//

export const signIn = async(user: {email: string, password: string}) => {
    return await signInWithEmailAndPassword(auth, user.email, user.password);
}

//?ACTUALIZAR USUARIO//
export const updateUser = (user: { displayName?: string | null; photoURL?: string | null; }) => {
    if(auth.currentUser) return updateProfile(auth.currentUser, user)
}

//?CERRAR SESION//
export const sigOutAccount = () => {
    localStorage.removeItem('user');
    return auth.signOut();
}

//? RECUPERAR CONTRASEÑA//
export const sentResetEmail = (email: string) => {
    return sendPasswordResetEmail(auth, email)
}


//TODO FUNCIONES DATABASE///

export const getCollection = async(colectionName: string, queryArray?:any[]) => {
    const ref = collection(db, colectionName);
    const q = queryArray ? query(ref, ...queryArray) : query(ref);
    return (await getDocs(q)).docs.map((doc) => ({id: doc.id, ...doc.data()}));

}

//?OBTENER UN DOCUMENTO DE UNA COLECCION//
export const getDocument = async (path:string) => {
    return (await getDoc(doc(db, path))).data();
}



//?SETEAR UN DOCUMENTO EN UNA COLECCION//
export const setDocument = (path:string, data:any) => {
    data.createAt = serverTimestamp();
    return setDoc(doc(db, path), data)
}

//? ACTUALIZAR UN DOCUMENTO EN UNA COLECCION//
export const updateDocument = (path:string, data:any) => {
    return updateDoc(doc(db, path), data)
}

//? ELIMINAR UN DOCUMENTO DE UNA COLECCION//
export const deleteDocument = (path:string) => {
    return deleteDoc(doc(db, path))
}

//? AGREGAR UN DOCUMENTO //////
export const addDocument = (path:string, data:any) => {
    data.createAt = serverTimestamp();
    return addDoc(collection(db, path), data)
}

//?TODO ===== FUNCIONES DEL STORAGE====== ///

//! SUBIR UN ARCHIVO CON FORMATO BASE64 & OBTENER SU URL//
export const uploadBase64 = async (path: string, base64: string) => {
    return uploadString(ref(storage, path), base64, 'data_url').then(() => {
        return getDownloadURL(ref(storage, path))
    })
}

//? FUNCIÓN ESPECÍFICA PARA AUTENTICACIÓN ABM //
export const signInABM = async(user: {email: string, password: string}) => {
    try {
        // Primero autenticar con Firebase Auth
        const authResult = await signInWithEmailAndPassword(auth, user.email, user.password);
        
        // Luego verificar si el usuario existe en la colección users_abm
        const userABMPath = `users_abm/${authResult.user.uid}`;
        const userABMData = await getDocument(userABMPath);
        
        if (!userABMData) {
            // Si no existe en users_abm, cerrar sesión y lanzar error
            await auth.signOut();
            throw new Error('Usuario no autorizado para acceder al sistema ABM');
        }
        
        // Si existe, guardar en localStorage y retornar datos
        localStorage.setItem('user', JSON.stringify(userABMData));
        return { user: authResult.user, userData: userABMData };
        
    } catch (error: any) {
        // Si es nuestro error personalizado, mantenerlo
        if (error.message === 'Usuario no autorizado para acceder al sistema ABM') {
            throw error;
        }
        // Si es error de Firebase, mantener el original
        throw error;
    }
}

//?CERRAR SESION ABM//
export const signOutABM = () => {
    localStorage.removeItem('user');
    return auth.signOut();
}

//?CERRAR SESION//