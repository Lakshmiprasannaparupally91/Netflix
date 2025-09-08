import {useState} from 'react'
import Header from './Header'
const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true);
    const toggleSignInForm = () => {
setIsSignInForm(!isSignInForm);
    }
  return (
    <div>
        <Header/>
        <div className='absolute'>
         <img src="https://assets.nflxext.com/ffe/siteui/vlv3/8d617e19-3c3c-4c28-8998-c9b14dbc7200/web/IN-en-20250901-TRIFECTA-perspective_48d84d4e-9558-46b8-a0f3-8b2dc8478431_small.jpg"
         alt="logo" className='w-full h-auto object-cover'/>
         </div>
         <form className= 'w-3/12 absolute bg-black p-12 my-36 mx-auto right-0 left-0 bg-opacity-80 text-white'>
            <h1 className='font-bold text-3xl p-2 m-4'>{isSignInForm ? "Sign In" : "Sign Up"}</h1>
            {!isSignInForm &&
            <input type='text' placeholder='FullName' className='p-2 m-2 bg-gray-500 w-full rounded-lg' />

            }
            <input type='text' placeholder='Email Address' className='p-2 m-2 bg-gray-500 w-full rounded-lg' />
            <input type='password' placeholder='Password' className='p-2 m-2  bg-gray-500 w-full rounded-lg'/>
            <button className='bg-red-700 p-4 m-4 w-full rounded-lg'>{isSignInForm ? "Sign In" : "Sign up"}</button>

            <p className='py-4 cursor-pointer' onClick={toggleSignInForm}>{isSignInForm ? "New to Netflix? Sign up now" : "Already User..Sign In now.. "}</p>
         </form>
    </div>
  )
}

export default Login