import { useState, useEffect } from "react"
import Form from "./components/FOrm"
import Table from "./components/Table"

function App() {

  const initialFormData = {
    name: "",
    email: "",
  }

  const [formData, setFormData] = useState(initialFormData)

  const [tableData, setTableData] = useState([])

  const [editIndex, setEditIndex] = useState(null)

  const handleFormDataChange = (key, value) => {


    setFormData(
      {
        ...formData,
        [key]: value
      }
    )

    console.log(formData)
  }


  const handleSubmitData = (e) => {
    e.preventDefault();
    // console.log("form submited", formData)

    if (editIndex !== null) {
      const updateData = [...tableData]
      updateData[editIndex] = formData
      setTableData(updateData)
      // console.log([...tableData, formData])

      setEditIndex(null)

    }

    else {
      setTableData(
        [...tableData, formData]
      )

    }

    setFormData(initialFormData)

    console.log([...tableData, formData])

  }


  const handleEdit = (index) => {

    const clickedItem = tableData[index]
    setFormData(clickedItem)
    // console.log("clicked", index)
    setEditIndex(index)
  }


  const handleDelete = (index) => {
    tableData.splice(index, 1)
    console.log(index)
    setTableData([...tableData])

    console.log([...tableData])

  }


  return (
    <div className="<div className='min-h-screen bg-gray-100 p-4'>">
      <Form handleFormDataChange={handleFormDataChange} handleSubmitData={handleSubmitData} formData={formData} editIndex={editIndex} />
      <Table tableData={tableData} handleEdit={handleEdit} handleDelete={handleDelete} />
    </div>
  )
}

export default App
