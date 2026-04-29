import React, { useState } from 'react'
import './myForm.css'


const MyForm = () => {
    // const [livePreview, setLivePreview] = useState({
    //     name: "",
    //     email: "",
    //     description: "",
    //     gender: "",
    //     hobbies: "",
    //     country: "",
    //     image: "",
    //     video: "",
    // })
    const [livePreview, setLivePreview] = useState(() => {
        const saved = localStorage.getItem("formData")
        return saved ? JSON.parse(saved) : {
            name: "",
            email: "",
            description: "",
            gender: "",
            hobbies: [],
            country: "",
            image: "",
            video: "",
        }
    })
    function handleChange(event) {
        const { name, value, type, checked, files } = event.target
        let updatedData
        if (type == "checkbox") {
            // setLivePreview(prev => ({
            //     ...prev,
            //     hobbies: checked ? [...prev.hobbies, value] : prev.hobbies.filter(h => h != value)
            // }))
            updatedData = {
                ...livePreview,
                hobbies: checked
                    ? [...livePreview.hobbies, value]
                    : livePreview.hobbies.filter(h => h !== value)
            }
        }
        else if (type === "file") {
            const file = files[0]
            const url = URL.createObjectURL(file)
            // setLivePreview(prev => ({
            //     ...prev,
            //     [name]: url
            // }))
            updatedData = {
                ...livePreview,
                [name]: url
            }

        }
        else {
            // setLivePreview(prev => ({
            //     ...prev,
            //     [name]: value
            // }))
            updatedData = {
                ...livePreview,
                [name]: value
            }
        }
        setLivePreview(updatedData)
        if (name !== "video") {
            localStorage.setItem("formData", JSON.stringify(updatedData))
        }
        // localStorage.setItem("formData", JSON.stringify(updatedData))
    }
    return (
        <div className='container'>
            <form action="" className='my_form'>
                <h1>Form</h1>
                <input type="text" name='name' placeholder="Name" onChange={handleChange} />
                <input type="email" name="email" placeholder='Your Email' onChange={handleChange} />
                <textarea name="description" placeholder="Description" onChange={handleChange}></textarea>
                <fieldset>
                    <legend>Gender:</legend>
                    <label htmlFor="male">Male <input type="radio" id='male' name="gender" value="Male" onChange={handleChange} /></label>
                    <label htmlFor="female">Female <input type="radio" id='female' name="gender" value="Female" onChange={handleChange} /></label>
                </fieldset>
                <fieldset>
                    <legend>Hobbies:</legend>
                    <label htmlFor="reading">Reading <input type="checkbox" name='hobbies' id='reading' value="Reading" onChange={handleChange} /></label>
                    <label htmlFor="sports">Sports <input type="checkbox" name='hobbies' id='sports' value="Sports" onChange={handleChange} /></label>
                    <label htmlFor="swimming">Swimming <input type="checkbox" name='hobbies' id='swimming' value="swimming" onChange={handleChange} /></label>
                </fieldset>
                <label htmlFor="">Counrty:</label>
                <select name="country" onChange={handleChange}>
                    <option value="">-- Select Country --</option>
                    <option value="Syria" >Syria</option>
                    <option value="Lebanon">Lebanon</option>
                    <option value="Jordan">Jordan</option>
                    <option value="Egypt">Egypt</option>
                </select>
                <input type="file" name="image" accept="image/*" onChange={handleChange} />
                <input type="file" name="video" accept="video/*" onChange={handleChange} />
            </form>
            <div className="live_preview">
                <h1>Live Preview</h1>
                {livePreview.name && <p>Name: {livePreview.name} </p>}
                {livePreview.email && <p>Email: {livePreview.email} </p>}
                {livePreview.description && <p>Description: {livePreview.description}</p>}
                {livePreview.gender && <p>Gender: {livePreview.gender}</p>}
                {livePreview.hobbies.length > 0 && <p>Hobbies: {livePreview.hobbies.join(" ")} </p>}
                {livePreview.country && <p>Counrty: {livePreview.country}</p>}
                {livePreview.image && <img src={livePreview.image} alt="preview" width="200" height="200" />}
                {livePreview.video && <video src={livePreview.video} controls width="200" height="200" />}
            </div>
        </div>
    )
}

export default MyForm