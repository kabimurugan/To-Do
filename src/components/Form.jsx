import React from 'react'

const Form = ({ handleFormDataChange, handleSubmitData, formData, editIndex }) => {
  return (
    <form onSubmit={handleSubmitData} className='w-5/6 md:w-2/5 mx-auto bg-white p-6 rounded-xl shadow-lg space-y-4 mt-8'>
      <h1 className='text-2xl font-bold text-gray-700'>{editIndex === null ? "Add User" : "Edit User"}</h1>
      
      <input 
        type="text" 
        placeholder='Enter Name' 
        className='w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400' 
        value={formData.name} 
        required
        onChange={(e) => handleFormDataChange("name", e.target.value)}
      />
      
      <input 
        type="email" 
        placeholder='Enter Email' 
        className='w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400' 
        value={formData.email}
        required 
        onChange={(e) => handleFormDataChange("email", e.target.value)}
      />
      
      <button 
        type='submit'
        className='w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200'>
        {editIndex === null ? "Add User" : "Update User"}
      </button>
    </form>
  )
}

export default Form
