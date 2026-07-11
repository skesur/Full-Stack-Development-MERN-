import { useState } from "react"
import axios from "axios"

const Signup = () => {
    const [un,setUn] =  useState("")
    const [pw,setPw] = useState("")
    const fun = async (e) => {
        e.preventDefault()
        try {
            var res = await axios.post("http://localhost:4000/signup",{un,pw})
            alert(res.data)
        } catch (m) {
            alert("User cannot be created")
            console.log(m.message)
        }
    }
    const show = async (e) => {
        e.preventDefault()
        try {
            var r = await axios.get("http://localhost:4000/show")
            var unames = r.data.map((u)=>u.username)
            alert(unames.join("\n"))
        } catch (m) {
            alert("User cannot be get")
            console.log(m.message)
        }
    }
    const update = async () => {
        
        try {
            var nun = prompt("Enter new Username : ")
            var res = await axios.post("http://localhost:4000/update",{un,nun})
            alert(res.data)
        } catch (m) {
            alert("User cannot be update")
            console.log(m.message)
        }
    }
    const deleteUser = async () => {
        try {
            var un = prompt("Enter new Username : ")
            var res = await axios.post("http://localhost:4000/deleteuser",{un})
            alert(res.data)
        } catch (m) {
            alert("User cannot be delete")
            console.log(m.message)
        }
    }
  return (
    <>
        <h1>Signup Form</h1><br/>
        <form onSubmit={fun} method="post">
            Username : <input type="text" value={un} required pattern="[A-Za-z]+[0-9]+.*" onChange={(e)=>setUn(e.target.value)}/><br/><br/>
            Password : <input type="password" value={pw} required minLength="8" maxLength="16" onChange={(e)=>setPw(e.target.value)}/><br/><br/>
            <input type="submit" value="Signup" /><br/><br/>
            <input type="reset" value="Reset" /><br /><br />
            <button type="button" value="Show" onClick={show}>Show</button><br /><br />
            <button type="button" value="Update" onClick={update}>Update</button><br /><br />
            <button type="button" value="Delete" onClick={deleteUser}>Delete</button>
        </form>
    </>
  )
}

export default Signup