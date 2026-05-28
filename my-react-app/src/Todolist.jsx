import React from "react";
import "./Todolist.css";

function Todolist() {
    const [data, setData] = React.useState({
        name: "",
        description: "",
    });

    const [array, setArray] = React.useState([]);
    const [nextId, setNextId] = React.useState(1);
    const [editId, setEditId] = React.useState(null);


    const handlechange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };


    const handleAdd = () => {
        if (!data.name.trim() || !data.description.trim()) return;

        const newTask = {
            id: nextId,
            name: data.name,
            description: data.description,
        };

        setArray([...array, newTask]);

        setNextId(nextId + 1);


        setData({
            name: "",
            description: "",
        });
    };


    const handleUpdate = () => {
        if (editId === null) return;

        const updatedArray = array.map((item) =>
            item.id === editId
                ? {
                      ...item,
                      name: data.name,
                      description: data.description,
                  }
                : item
        );

        setArray(updatedArray);


        setData({
            name: "",
            description: "",
        });

        setEditId(null);
    };


    const handleDelete = (id) => {
        const filtered = array.filter((item) => item.id !== id);
        setArray(filtered);
    };


    const handleEdit = (task) => {
        setData({
            name: task.name,
            description: task.description,
        });

        setEditId(task.id);
    };

    return (
        <div className="container">
            <h2 className="title">Task Manager</h2>

            <div className="form">
                <input
                    className="input"
                    type="text"
                    name="name"
                    placeholder="Task Name"
                    value={data.name}
                    onChange={handlechange}
                />

                <input
                    className="input"
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={data.description}
                    onChange={handlechange}
                />

                <div className="btn-group">
                    <button className="btn add" onClick={handleAdd}>
                        Add Task
                    </button>

                    <button className="btn update" onClick={handleUpdate}>
                        Update Task
                    </button>
                </div>
            </div>

            <div className="card-container">
                {array.map((val) => (
                    <div className="card" key={val.id}>
                        <div className="card-header">
                            <span className="task-id">#{val.id}</span>
                        </div>

                        <h3 className="task-name">{val.name}</h3>

                        <p className="task-desc">{val.description}</p>

                        <div className="card-actions">
                            <button
                                className="btn edit"
                                onClick={() => handleEdit(val)}
                            >
                                Edit
                            </button>

                            <button
                                className="btn delete"
                                onClick={() => handleDelete(val.id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Todolist;