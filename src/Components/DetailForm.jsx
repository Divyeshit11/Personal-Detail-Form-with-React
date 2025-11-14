import React, { useState } from 'react'

const initialForm = {
  fullname: '', password: '', email: '', phone: '',
  website: '', dob: '', contact_time: '', favorite_color: '',
  age: '', skill: '', gender: '', interests: [], country: '', languages: [], bio: ''
}

export default function DetailForm({ theme, onSave }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  function handleChange(e){
    const { name, value, type, checked } = e.target
    if(type === 'checkbox') {
      setForm(prev => {
        const set = new Set(prev.interests)
        if(checked) set.add(value)
        else set.delete(value)
        return {...prev, interests: Array.from(set)}
      })
    } else if (e.target.multiple) {
      const opts = Array.from(e.target.selectedOptions).map(o => o.value)
      setForm(prev => ({...prev, [name]: opts}))
    } else {
      setForm(prev => ({...prev, [name]: value}))
    }
  }

  function validateAll(){
    const e = {}
    if(!form.fullname.trim()) e.fullname = 'Name is required'
    if(form.fullname && !/^[A-Za-z]*\s{1}[A-Za-z]*$/.test(form.fullname)) e.fullname = 'Write full name'
    if(!form.password || form.password.length !== 6) e.password = 'Password must be exactly 6 chars'
    if(!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email invalid'
    if(!form.phone || !/^\d{10}$/.test(form.phone)) e.phone = 'Phone must be 10 digits'
    if(!form.website || !/^(https?:\/\/)?([\w\d-]+\.)+[\w-]{2,4}(\/.*)?$/.test(form.website)) e.website = 'Website invalid'
    if(!form.dob) e.dob = 'DOB required'
    else if (new Date(form.dob) >= new Date()) e.dob = 'DOB must be in the past'
    if(!form.contact_time) e.contact_time = 'Contact time required'
    if(!form.age || !(Number(form.age) >=0 && Number(form.age) <= 120)) e.age = 'Enter valid age'
    if(!form.skill || !(Number(form.skill) >=0 && Number(form.skill) <= 10)) e.skill = 'Skill 0-10'
    if(!form.gender) e.gender = 'Gender required'
    if(!form.interests || form.interests.length === 0) e.interests = 'Select at least one interest'
    if(!form.country) e.country = 'Country required'
    if(!form.languages || form.languages.length === 0) e.languages = 'Select at least one language'
    if(!form.bio || form.bio.length < 30) e.bio = `Bio requires ${30 - (form.bio?.length || 0)} more chars`
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e){
    e.preventDefault()
    if(!validateAll()) return
    onSave(form)
    setForm(initialForm)
    setErrors({})
  }

  return (
    <div className="form-container">
      <form id="detail-form" onSubmit={handleSubmit}>
        <table className="form-table">
          <tbody>
            <Row label="Full Name">
              <input name="fullname" value={form.fullname} onChange={handleChange} onBlur={handleChange}
              placeholder='Firtst and Lastname'/>
              <span>{errors.fullname}</span>
            </Row>

            <Row label="Password">
              <input name="password" type="password" value={form.password} onChange={handleChange} placeholder='6 digit password'/>
              <span>{errors.password}</span>
            </Row>

            <Row label="Email">
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder='ex. person@gmail.com'/>
              <span>{errors.email}</span>
            </Row>

            <Row label="Phone Number">
              <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder='10 digit number'/>
              <span>{errors.phone}</span>
            </Row>

            <Row label="Website/Portfolio">
              <input name="website" type="url" value={form.website} onChange={handleChange} placeholder='website'/>
              <span>{errors.website}</span>
            </Row>

            <Row label="Date of Birth">
              <input name="dob" type="date" value={form.dob} onChange={handleChange}/>
              <span>{errors.dob}</span>
            </Row>

            <Row label="Preferred Contact Time">
              <input name="contact_time" type="time" value={form.contact_time} onChange={handleChange} />
              <span>{errors.contact_time}</span>
            </Row>

            <Row label="Favorite Color">
              <input name="favorite_color" value={form.favorite_color} onChange={handleChange}/>
              <span>{errors.favorite_color}</span>
            </Row>

            <Row label="Age">
              <input name="age" type="number" min="1" value={form.age} onChange={handleChange} placeholder='age'/>
              <span>{errors.age}</span>
            </Row>

            <Row label="Skill Level (0-10)">
              <input name="skill" type="number" value={form.skill} onChange={handleChange} placeholder='0-10'/>
              <span>{errors.skill}</span>
            </Row>

            <tr>
              <td><label>Gender:</label><br/><span>{errors.gender}</span></td>
              <td>
                <label><input name="gender" type="radio" value="Male" checked={form.gender==='Male'} onChange={handleChange}/> Male</label>
                <label><input name="gender" type="radio" value="Female" checked={form.gender==='Female'} onChange={handleChange}/> Female</label>
              </td>
            </tr>

            <tr>
              <td><label>Interests:</label><br/><span>{errors.interests}</span></td>
              <td>
                <label><input type="checkbox" name="interests" value="Music" checked={form.interests.includes('Music')} onChange={handleChange}/> Music</label>
                <label><input type="checkbox" name="interests" value="Sports" checked={form.interests.includes('Sports')} onChange={handleChange}/> Sports</label>
                <label><input type="checkbox" name="interests" value="Coding" checked={form.interests.includes('Coding')} onChange={handleChange}/> Coding</label>
              </td>
            </tr>

            <Row label="Country">
              <select name="country" value={form.country} onChange={handleChange}>
                <option value="">Select Country</option>
                <option value="USA">USA</option>
                <option value="India">India</option>
              </select>
              <span>{errors.country}</span>
            </Row>

            <Row label="Languages">
              <select name="languages" multiple value={form.languages} onChange={handleChange}>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Gujarati">Gujarati</option>
                <option value="Other">Other</option>
              </select>
              <span>{errors.languages}</span>
            </Row>

            <Row label="Bio">
              <textarea name="bio" rows="4" value={form.bio} onChange={handleChange}placeholder='min 30 chars'></textarea >
              <span>{errors.bio}</span>
            </Row>

            <tr>
              <td colSpan="2" style={{textAlign:'center'}}>
                <button type="submit" className={`${theme}-button`}>Save</button>
                <button type="reset" onClick={()=>{setForm(initialForm); setErrors({})}}>Cancel</button>
              </td>
            </tr>

          </tbody>
        </table>
      </form>
    </div>
  )
}

function Row({label, children}){
  return (
    <tr>
      <td><label>{label}</label></td>
      <td>{children}</td>
    </tr>
  )
}
