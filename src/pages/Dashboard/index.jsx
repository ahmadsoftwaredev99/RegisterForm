import { useEffect, useState } from "react";
import { Button, Col, Form, Input, message, Row } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { createData, updateUserData } from "../store/slice/userSlice";
import AllData from "../../components/AllData";
import "./dashboard.css";

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
};
const emailFormat = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const Dashboard = () => {
  const dispatch = useDispatch();
  const updateDoc = useSelector((store) => store.userSlice.updateUser);
  const [state, setState] = useState(initialState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (updateDoc) {
      setState(updateDoc);
    }
  }, [updateDoc]);

  const handleChange = (e) => {
    setState((s) => ({ ...s, [e.target.name]: e.target.value }));
  };
  const handleClick = async () => {
    let { firstName, lastName, email, password, confirmPassword } = state;

    firstName = firstName.trim();
    lastName = lastName.trim();
    email = email.trim();
    password = password.trim();
    confirmPassword = confirmPassword.trim();

    if (firstName < 3) {
      return message.error("Please Enter Correct Name");
    }
    if (!lastName) {
      return message.error("Please Enter Full Name");
    }
    if (!emailFormat.test(email)) {
      return message.error("Enter a Valid Email");
    }
    if (!password || password < 6) {
      return message.error("Please Enter Password atleast 6 characters");
    }
    if (!password == confirmPassword) {
      return message.error("Password Does no Match");
    }

    setLoading(true);

    const validData = { firstName, lastName, email, password, confirmPassword };
    try {
      if (updateDoc) {
        await dispatch(
          updateUserData({ id: updateDoc.id, ...validData })
        ).unwrap();
      } else {
        await dispatch(createData(validData)).unwrap();
      }
      message.success("User Registered successFully");
      setState(initialState);
      setLoading(false);
    } catch (error) {
      console.log("Erroe", error);
    }
  };

  return (
    <>
      <main className="dashboardMain p-3 p-md-4 ">
        <div className="card p-3 p-md-4">
          <h1 className="text-center ">Register Form</h1>
          <Form layout="vertical">
            <Row gutter={16} className="mt-3">
              <Col xs={24} md={12}>
                <Form.Item label="First Name" required>
                  <Input
                    type="text"
                    name="firstName"
                    placeholder="Enter Your First Name"
                    onChange={handleChange}
                    value={state.firstName}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="Last Name" required>
                  <Input
                    type="text"
                    name="lastName"
                    placeholder="Enter Your Last Name"
                    onChange={handleChange}
                    value={state.lastName}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Email" required>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Enter Your Email"
                    onChange={handleChange}
                    value={state.email}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Password" required>
                  <Input.Password
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    value={state.password}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label="Confirm Password" required>
                  <Input.Password
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    onChange={handleChange}
                    value={state.confirmPassword}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Button
                  type="primary"
                  block
                  size="large"
                  htmlType="submit"
                  onClick={handleClick}
                  loading={loading}
                >
                  {updateDoc ? "Update User" : "Register"}
                </Button>
              </Col>
            </Row>
          </Form>
        </div>
      </main>
      <AllData />
    </>
  );
};

export default Dashboard;
