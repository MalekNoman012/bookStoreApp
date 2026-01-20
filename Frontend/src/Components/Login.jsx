import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from "react-hook-form"

function Login() {
     const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm()
    const onSubmit = (data) => console.log(data)
  return (
    <>
      <div id="" className="flex justify-center items-center h-screen dark:bg-slate-800">
        <div className="modal-box  dark:bg-slate-900 dark:text-white">
          <form method="dialog" onSubmit={handleSubmit(onSubmit)}>
            {/* if there is a button in form, it will close the modal */}
            <Link to="/" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</Link>

          <h3 className="font-bold text-lg">Login</h3>
          <div className='mt-4 space-y-2'> 
            <label>Email</label>
            <br/>
            <input type="email" placeholder='Enter The Email' className='w-80 px-3 py-1 border rounded-md outline-none'
             {...register("email", { required: true })}
            />
            <br/>
            {errors.email && <span className='text-red-500 text-sm'>This field is required</span>}
          </div>
          {/* ///// Password Field */}
          <div className='mt-4 space-y-2'> 
            <label>Password</label>
            <br/>
            <input type="password" placeholder='Enter The Password' className='w-80 px-3 py-1 border rounded-md outline-none'
            {...register("password", { required: true })} />
            <br/>
            {errors.password && <span className='text-red-500 text-sm'>This field is required</span>}
          </div>
          <div className='flex justify-around mt-4 '>
            <button className='bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-900 duration-200' type='submit'>Login</button>
            <p>
              Not registered?<Link className='underline text-blue-500 cursor-pointer' 
              to="/signup">SignUp</Link>
            </p>
          </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Login