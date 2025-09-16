import { useEffect, useState } from "react";
import { Card, Row, Col, message } from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
  EditOutlined,
  DeleteOutlined,
  HeartOutlined,
  HeartFilled,
} from "@ant-design/icons";
import "antd/dist/reset.css";

import ModalEdit from "./components/ModalEdit";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await resp.json();
        const usersWithLike = users.map((u) => ({ ...u, liked: false }));
        setData(usersWithLike);
      } catch (error) {
        console.log(error);
      }finally{
        setLoading(false)
      }
    };
    fetchData();
  }, []);


  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleUpdate = (values) => {
    setData((prev) =>
      prev.map((u) => (u.id === editingUser.id ? { ...u, ...values } : u))
    );
    setIsModalOpen(false);
    message.success("User updated successfully!");
  };

  
  const handleDelete = (id) => {
    setData((prev) => prev.filter((u) => u.id !== id));
    message.success("User deleted!");
  };

  
  const handleLike = (id) => {
    setData((prev) =>
      prev.map((u) => (u.id === id ? { ...u, liked: !u.liked } : u))
    );
  };

  if (loading) {
  return (
    <div className="loader-container">
      <div className="sk-chase">
        <div className="sk-chase-dot"></div>
        <div className="sk-chase-dot"></div>
        <div className="sk-chase-dot"></div>
        <div className="sk-chase-dot"></div>
        <div className="sk-chase-dot"></div>
        <div className="sk-chase-dot"></div>
      </div>
    </div>
  );
}


  return (
    <div style={{ padding: "20px", fontSize: "22px" }}>
      <Row gutter={[16, 16]}>
        {data.map((user) => {
          const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

          return (
            <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
              <Card
                cover={
                  <img
                    alt={user.name}
                    src={avatarUrl}
                    style={{ height: "200px", objectFit: "contain" }}
                  />
                }
                actions={[
                  user.liked ? (
                    <HeartFilled
                      key="heart"
                      style={{ color: "red", fontSize: "22px" }} 
                      onClick={() => handleLike(user.id)}
                    />
                  ) : (
                    <HeartOutlined
                      key="heart"
                      style={{ color: "red", fontSize: "22px" }}
                      onClick={() => handleLike(user.id)}
                    />
                  ),
                  <EditOutlined
                    key="edit"
                    onClick={() => handleEdit(user)}
                    style={{ fontSize: "22px" }}
                  />,
                  <DeleteOutlined
                    key="delete"
                    onClick={() => handleDelete(user.id)}
                    style={{ fontSize: "22px" }}
                  />,
                ]}
              >
                <Card.Meta
                  title={user.name}
                  description={
                    <>
                      <p style={{ fontSize: "15px" }}>
                        <MailOutlined /> {user.email}
                      </p>
                      <p>
                        <PhoneOutlined /> {user.phone}
                      </p>
                      <p>
                        <GlobalOutlined /> {`http://${user.website}`}
                      </p>
                    </>
                  }
                />
              </Card>
            </Col>
          );
        })}
      </Row>

    
      <ModalEdit
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onSave={handleUpdate}
        user={editingUser}
      />
    </div>
  );
}

export default App;
