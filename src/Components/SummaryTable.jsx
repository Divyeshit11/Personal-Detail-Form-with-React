import React, { useState } from 'react'

export default function SummaryTable({ entries, onDelete, onUpdate, theme }) {
  const [editingName, setEditingName] = useState(null)
  const [editValues, setEditValues] = useState({})

  function startEdit(entry){
    setEditingName(entry.fullname)
    setEditValues(entry)
  }

  function cancelEdit(){ setEditingName(null); setEditValues({}) }

  function handleEditChange(e){
    const { name, value } = e.target
    setEditValues(prev => ({...prev, [name]: value}))
  }

  function saveEdit(){
    onUpdate(editingName, editValues)
    cancelEdit()
  }

  return (
    <div id="summary-container">
      <table id="summary-table" border="1">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Phone</th><th>Website</th><th>DOB</th><th>Contact Time</th>
            <th>Age</th><th>Skill</th><th>Gender</th><th>Interests</th><th>Country</th><th>Languages</th><th>Bio</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e, i) => {
            const isEditing = editingName === e.fullname
            return (
              <tr key={i} className={isEditing ? 'editing' : ''}>
                {isEditing ? (
                  <>
                    <td><input name="fullname" value={editValues.fullname} onChange={handleEditChange} /></td>
                    <td><input name="email" value={editValues.email} onChange={handleEditChange} /></td>
                    <td><input name="phone" value={editValues.phone} onChange={handleEditChange} /></td>
                    <td><input name="website" value={editValues.website} onChange={handleEditChange} /></td>
                    <td><input type="date" name="dob" value={editValues.dob} onChange={handleEditChange} /></td>
                    <td><input type="time" name="contact_time" value={editValues.contact_time} onChange={handleEditChange} /></td>
                    <td><input type="number" name="age" value={editValues.age} onChange={handleEditChange} /></td>
                    <td><input type="number" name="skill" value={editValues.skill} onChange={handleEditChange} /></td>
                    <td><input name="gender" value={editValues.gender} onChange={handleEditChange} /></td>
                    <td><input name="interests" value={Array.isArray(editValues.interests) ? editValues.interests.join(', ') : editValues.interests} onChange={handleEditChange} /></td>
                    <td><input name="country" value={editValues.country} onChange={handleEditChange}/></td>
                    <td><input name="languages" value={Array.isArray(editValues.languages) ? editValues.languages.join(', ') : editValues.languages} onChange={handleEditChange} /></td>
                    <td><input name="bio" value={editValues.bio} onChange={handleEditChange} /></td>
                    <td>
                      <button onClick={saveEdit} className={`${theme}-button`}>Save</button>
                      <button onClick={cancelEdit} className={`${theme}-button`}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{e.fullname || '-'}</td>
                    <td>{e.email || '-'}</td>
                    <td>{e.phone || '-'}</td>
                    <td>{e.website || '-'}</td>
                    <td>{e.dob || '-'}</td>
                    <td>{e.contact_time || '-'}</td>
                    <td>{e.age || '-'}</td>
                    <td>{e.skill || '-'}</td>
                    <td>{e.gender || '-'}</td>
                    <td>{Array.isArray(e.interests) ? e.interests.join(', ') : (e.interests || '-')}</td>
                    <td>{e.country || '-'}</td>
                    <td>{Array.isArray(e.languages) ? e.languages.join(', ') : (e.languages || '-')}</td>
                    <td>{e.bio || '-'}</td>
                    <td>
                      <button onClick={()=>startEdit(e)} className={`${theme}-button`}>Edit</button>
                      <button onClick={()=>onDelete(e.fullname)} className={`${theme}-button`}>Delete</button>
                    </td>
                  </>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
