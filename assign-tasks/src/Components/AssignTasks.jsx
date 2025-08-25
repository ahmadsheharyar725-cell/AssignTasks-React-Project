import React from "react";
import { useContext } from "react";
import { Container, Form, Button, Card, Row, Col } from "react-bootstrap";
import { UsersContext } from "../Context/UsersContext";
import { useState } from "react";
const AssignTasks = () => {
  const { users, dispatch } = useContext(UsersContext);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("To DO");
  const [assignedUser, setAssignedUser] = useState("");
  const [loading, setLoading] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const newTask = {
        id:Date.now(),
      title,
      status,
      assignedUser,
    };

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newTask),
        }
      );
      dispatch({ type: "ADD_TASK", payload: newTask });
      // console.log(newTask);
      setTitle("");
      setStatus("To Do");
      setAssignedUser("");
    } catch (err) {
      alert("Error adding " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Container className="mt-5">
        <h2 className="mb-4 text-center fw-bold">Add New Task</h2>
        <Form onSubmit={handleSubmit}>
          <Row className="g-4 justify-content-center">
            <Col xs={12} md={5}>
              <Card className="shadow-sm p-3 h-100">
                <Card.Body>
                  <Card.Title className="mb-3 fw-semibold">
                    Task Details
                  </Card.Title>
                  <Form.Group controlId="taskTitle" className="mb-3">
                    <Form.Label>Task Title</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter task title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </Form.Group>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={5}>
              <Card className="shadow-sm p-3 h-100">
                <Card.Body>
                  <Card.Title className="mb-3 fw-semibold">
                    Assign Task
                  </Card.Title>
                  <Form.Group controlId="assignUser" className="mb-3">
                    <Form.Label>Assign to User</Form.Label>
                    <Form.Select
                      value={assignedUser}
                      onChange={(e) => setAssignedUser(e.target.value)}
                    >
                      <option value="">Select a user</option>
                      {users.map((user) => (
                        <option key={user.name} value={user.name}>
                          {user.name} ({user.username})
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>

                  <Form.Group controlId="taskStatus" className="mb-3">
                    <Form.Label>Status</Form.Label>
                    <Form.Select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option>To Do</option>
                      <option>In Progress</option>
                      <option>Done</option>
                    </Form.Select>
                  </Form.Group>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <div className="d-flex justify-content-center mt-4">
            <Button
              type="submit"
              variant="purple"
              size="lg"
              className="fw-bold"
              style={{
                backgroundColor: "#656465ff",
                border: "none",
                minWidth: "200px",
              }}
              disabled={loading}
            >
              {loading ? "Adding Task..." : "Add Task"}
            </Button>
          </div>
        </Form>
      </Container>
    </>
  );
};
export default AssignTasks;
