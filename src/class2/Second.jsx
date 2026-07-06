import { useState , useEffect } from "react";

import {useForm} from "react-hook-form"
function Second({name , city , skills}){

    // props keywod means   accessing all the data from parent in object formate

    // console.log(props);
    return(
        <>
        {/* <h1>My name is {props.name} I live in {props.city} </h1> */}
        <h1>My name is {name} I live in {city} </h1>
        <h2>Skills:{skills}</h2>
        </>
    )
}

export default Second

export function UseEffect(){

    let [count , setcount] = useState(0);
    let [count1 , setcount1] = useState(10);

    console.log(count);
    console.log(count1);

    // usecase 1 : Without dependency : it will run on each render in a page
    //usecase 2 : With Empty array. : It will run on first render & will not run on re render

    // useEffect(()=>{
    //     console.log("2nd use case")
    // },[])

    // usecase 3: With dependency :it will only run when there is any change in the dependency
    useEffect(()=>{
            console.log("IIIrd use case")
    },[count1])
    return(
        <>
        <h1>use effect</h1>
        <button onClick = {()=>{setcount(count+1)}}>increase count</button>
        <button onClick = {()=>{setcount1(count1+10)}}>increase count1</button>


        </>
    )
}



export function FormhandlingManual(){

    const [formData , setformData] = useState({
        name:"",
        email:""
    });

    //input : event --> onchange(target: name(perticular input pe kaun sa name hai ) & value(jo input me type kra)) 

    function handleinputchange(e){
        setformData({
            ...formData,
            [e.target.name] : e.target.value
        })
    }

    function handlesubmit(e){
        e.preventDefault() // ye form ke refresh ko rok lega
        console.log(formData)
    }
    // console.log(formData);

    return(
        <>
        <h1>Form Handling</h1>


        {/* on submit ye turnat refres ho jata hai */}
             <form action="" onSubmit={handlesubmit}>
                <label htmlFor="Name">Name:</label>
                <input type="text"

                 name="name"
                 value={formData.name}
                 onChange = {handleinputchange}

                 placeholder="Enter Your Name" />
                <br />
                <label htmlFor="Email">Email:</label>
                <input type="email" 

                name="email"
                value={formData.email}
                onChange ={handleinputchange}

                placeholder="Enter your email here" />
                <br />
                <input type="submit" />
             </form>
        </>
    )
}

//Handling form using Package(react-hook-form)
export function FormHAndlingPackage(){
    const {
        register,
        reset,// values ko reset kr deta hai
        handleSubmit, // isme prevent default inbuild hai
        formState:{errors}
      }=useForm()

      function handleData(data){
            console.log(data);
            reset();
      }

    return(
        <>
          <form action="" onSubmit={handleSubmit(handleData)}>
                <label htmlFor="Name">Name:</label>
                <input type="text"
                    {...register("name",{required:true})} // this link your input feild and extract the data
                
                 placeholder="Enter Your Name" />
                <br />
                <label htmlFor="Email">Email:</label> 
                <input type="email" 
                    {...register("email")}
              

                placeholder="Enter your email here" />
                <br />
                <input type="submit" />
             </form>
        </>
    )
}