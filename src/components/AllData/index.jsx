import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteData, fetchingData, updatewithId } from "../../pages/store/slice/userSlice";
import { Button, Space } from "antd";

const AllData = () => {
  
  const getting = useSelector((store) => store.userSlice.userData);
  const dispatch = useDispatch()
  useEffect(()=>{
    dispatch(fetchingData())
  },[])

  const handleDelete =(id)=>{
    dispatch(deleteData(id))
    }
    const handleEdit=(id)=>{
    dispatch(updatewithId(id))
    }
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <table className="table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {getting.map((items, index) => (
                  <tr key={index}>
                    <th>{index+1}</th>
                    <td>{items?.firstName}</td>
                    <td>{items?.lastName}</td>
                    <td>{items?.email}</td>
                    <td>
                      <Space>
                    <Button type="primary" onClick={()=>handleEdit(items?.id)}> Edit</Button>
                    <Button type="primary" danger onClick={()=>handleDelete(items?.id)} >Delete</Button>
                      </Space>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default AllData;
