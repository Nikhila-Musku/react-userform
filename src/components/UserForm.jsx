import {useForm} from 'react-hook-form'
import {useState} from 'react'


function UserForm() {
  let {register,handleSubmit,setValue,formState:{errors}}=useForm()

  let [selectedCountry,setSelectedCountry]=useState()
 
 
  const OnFormSubmit=(obj)=>{
    // console.log(obj)
   const {username,country,state}=obj
   console.log({username,country,state})

  }

  const handelSelect=(country)=>{
       setSelectedCountry(country)
         setValue("state", "");      
  }

  const states={
    India:["Telangana","Andhra Pradesh","Maharashtra"],
    USA:["New York","California","Texas"],
    Russia:["MosCow","Kazan","Sochi"]
  }

  return (
       <div className="container">
         <form className="text-center w-50 mx-auto bg-light" onSubmit={handleSubmit(OnFormSubmit)}>
            <input type="text"{...register("username",{required:true})}  className="form-control mb-3 w-50 mx-auto" placeholder="username"  />
            {errors?.username && <p class="text-danger">Username is required</p>}
            <input type="number"{...register("age",{required:true})}  className="form-control mb-3 w-50 mx-auto" placeholder="age" />
             {errors?.age && <p class="text-danger">age is required</p>}
            <div>
            <input type="radio" name="country" id="India" {...register("country",{required:true})}className="form-check-input me-2 ms-3" value="India" onClick={()=>handelSelect("India")}/>
            <label htmlFor="India"className="form-check-label">India</label>
            <input type="radio" name="country" id="USA"{...register("country",{required:true})} className="form-check-input me-2 ms-3" value="USA" onClick={()=>handelSelect("USA")}/>
            <label htmlFor="USA" className="form-check-label">USA</label>
            <input type="radio" name="country" id="Russia"{...register("country",{required:true})} className="form-check-input me-2 ms-3" value="Russia" onClick={()=>handelSelect("Russia")}/>
            <label htmlFor="Russia"className="form-check-label">Russia</label> 
            </div>
             {errors?.country && <p className="text-danger">Country is required</p>}

            {/* display the dropdown only when the country is selected */}
            {selectedCountry &&(
            <select {...register("state")} className="form-select mt-4 w-50 mx-auto">
                 {
                  states[selectedCountry].map((state)=>(
                    <option value={state} key={state}>{state}</option>
                  )
                 )}
            </select>
             )}
           <button type="submit" className="btn btn-success mt-3">Submit</button>
        </form>
    </div>
  )
}

export default UserForm