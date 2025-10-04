import React from 'react'

const Table = ({ tableData, handleEdit, handleDelete }) => {
  return (
    <div className='w-11/12 md:w-3/5 mx-auto mt-8  bg-white shadow-lg rounded-xl overflow-hidden'>
      <h1 className='text-2xl font-bold text-gray-700 text-center py-4'>User List</h1>
      <table className='w-full mx-auto border'>
        <thead className='bg-gray-100'>
          <tr>
            <th className='px-6 py-3 text-center text-gray-600 border'>Name</th>
            <th className='px-6 py-3 text-center text-gray-600 border'>Email</th>
            <th className='px-6 py-3 text-center text-gray-600 border'>Actions</th>
          </tr>
        </thead>

        <tbody className='divide-y divide-gray-200'>
          {tableData.map((data, index) => (
            <tr key={index} className='hover:bg-gray-50 transition duration-200'>
              <td className='px-6 py-3 text-center border'>{data.name}</td>
              <td className='px-6 py-3 text-center border'>{data.email}</td>
              <td className='px-6 py-3 text-center flex justify-center gap-4'>
                <button 
                  onClick={() => handleEdit(index)} 
                  className='bg-yellow-400 px-3 py-1 rounded-md hover:bg-yellow-500 transition duration-200'>
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(index)} 
                  className='bg-red-500 px-3 py-1 rounded-md hover:bg-red-600 transition duration-200'>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table
