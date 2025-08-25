import React from 'react'
import { useContext } from 'react';
import { UsersContext } from '../Context/UsersContext';
import { Button, Card, Col, Container, Row, Spinner, Modal, Form } from 'react-bootstrap';  
import { useState } from 'react';

const Tasks=()=>{
    const{tasks,dispatch,users}=useContext(UsersContext);
    const[deleting,setDeleting]=useState(false);
    const[editTask,setEditTask]=useState(null);
    const[editTitle,setEditTitle]=useState('');
    const[editAssignedUser,setEditAssignedUser]=useState('');
    const[editStatus,setEditStatus]=useState('To Do');
    const[updating,setUpdating]=useState(false);

    const hanldeEdit=(task)=>{
        setEditTask(task);
        setEditTitle(task.title);
        setEditStatus(task.status);
        setEditAssignedUser(task.assignedUser);

    }
    const handleSaveEdit=async()=>{
        setUpdating(true);
        if(!editTask) return;
        const updatedTask={
            id:editTask.id,
            title:editTitle,
            assignedUser:editAssignedUser,
            status:editStatus
        }

        try{
            const response =await fetch(
                 `https://jsonplaceholder.typicode.com/posts/${editTask.id}`,
                 {
                    method:"PATCH",
                    headers:{"Content-Type":"application/json"},
                    body:JSON.stringify(updatedTask)
                 }
            );  
            if(!response.ok){
                throw new Error("Failed to  update task on server");
            }
            dispatch({type:"EDIT_TASK",payload:updatedTask});
            setEditTask(null);
        }catch(err){
            
    alert("Error updating task: " + err.message);
        }finally{
            setUpdating(false);
        }
    }
   

    const handleDelete=async(id)=>{
        setDeleting(true);
        try{
            const response=await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`,
                {
                    method:"DELETE"
                }
            );
            dispatch({type:"DELETE",payload:id});
            
        }catch(err){
            alert("Error deleting task: " + err.message);
       
        }finally{
            setDeleting(false);
        }
    }

    return(<>
     <Container className="mt-4">
      <h2 className="mb-4 text-center fw-bold">Assigned Tasks</h2>
       {deleting && (
        <div className="position-fixed top-50 start-50 translate-middle d-flex align-items-center bg-light p-3 rounded shadow">
          <Spinner animation="border" role="status" className="me-2" />
          <span>Deleting Task...</span>
        </div>
      )}
      {tasks.length === 0 ? (
        <p className="text-center text-muted">No tasks assigned yet.</p>
      ) : (
        <Row className="g-4">
          {tasks.map((task) => (
            <Col key={task.id} xs={12} md={6} lg={4}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <Card.Title className="fw-semibold">{task.title}</Card.Title>
                  <Card.Text>
                    <strong>Assigned to:</strong> {task.assignedUser} <br />
                    <strong>Status:</strong> {task.status}
                  </Card.Text>
                   <div className="d-flex justify-content-between mt-3">
                    <Button
                      variant="primary"
                      size="sm"
                     onClick={()=>hanldeEdit(task)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(task.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
    <Modal show={editTask!==null} onHide={()=>setEditTask(null)}>
        <Modal.Header closeButton>
            <Modal.Title>Edit Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            {updating && (
        <div className="position-fixed top-50 start-50 translate-middle d-flex align-items-center bg-light p-3 rounded shadow">
          <Spinner animation="border" role="status" className="me-2" />
          <span>Updating Task...</span>
        </div>
      )}
            <Form>
              <Form.Group  className='mb-3'>
                <Form.Label>Task Title</Form.Label>
                <Form.Control value={editTitle} type='text' onChange={(e)=>setEditTitle(e.target.value)}/>
              </Form.Group>

              <Form.Group className='mb-3'>
                <Form.Label>Assigned User</Form.Label>
                <Form.Select value={editAssignedUser} onChange={(e)=>setEditAssignedUser(e.target.value)}>
                  <option value="">Select a User</option>
                  {users.map((u)=>(
                    <option key={u.id} value={u.name}>
                      {u.name} ({u.username})
                    </option>
                  ))}
                </Form.Select>

              </Form.Group>

              <Form.Group className='mb-3'>
                <Form.Label>Status</Form.Label>
                <Form.Select value={editStatus} onChange={(e)=>setEditStatus(e.target.value)}>
                  <option>To Do</option>
                <option>In Progress</option>
                <option>Done</option>
                </Form.Select>
              </Form.Group>
            </Form>
            <Modal.Footer>
             <Button variant="primary" onClick={handleSaveEdit}>
      Save
    </Button>
          </Modal.Footer>
        </Modal.Body>
    </Modal>
    
    
    
    
    </>)
}
export default Tasks;