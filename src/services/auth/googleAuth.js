import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup } from "firebase/auth"
import {auth} from "../../firebase"

const googleSignIn = async()=>{

    const provider = new GoogleAuthProvider()
    
    return await signInWithPopup(auth, provider).then(result=>{
        const user = result.user

        return {
            status: true,
            user
        }
    }).catch(e=>{
        const message = e.message
        return {
            status: false,
            error: message
        }
    })

}

const getCurrentUserUID = async(callback)=>{

    const unsub = onAuthStateChanged(auth, (user)=>{
        callback(user)
    })

    return unsub

}


export {googleSignIn, getCurrentUserUID}