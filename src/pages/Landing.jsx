import React from 'react';
import { useState, useEffect } from "react"
import Form from "../components/Form"
import Table from "../components/Table"
import Navbar from '../components/Navbar';

const Landing = () => {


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
        <div className=' '>

            <Navbar />

            <div className={`h-[90vh] flex flex-col items-center ${tableData.length === 0 ? "justify-center" : "justify-start pt-10"}`}>
                <Form handleFormDataChange={handleFormDataChange} handleSubmitData={handleSubmitData} formData={formData} editIndex={editIndex} />
                {tableData.length > 0 && (
                    <Table
                        tableData={tableData}
                        handleEdit={handleEdit}
                        handleDelete={handleDelete}
                    />
                )}
            </div>
        </div>


    );
};

export default Landing;
