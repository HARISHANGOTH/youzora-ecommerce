import axios from 'axios';
import React, { useEffect, useState } from 'react'

const ApproveForm = () => {
    const[merchants,setMerchants]=useState([]);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchMerchants= async()=>{
            try{
                const response = await axios.get('http://localhost:8080/getAllMerchant');
                setMerchants(response.data.data);
                setError(null);
            }catch(error)
            {
                console.error("Error While Featching Data",error);
                setError("Something Went Wrong");
            }
        };
        fetchMerchants();
    },[])
    const updateMerchantStatus= async(id,status)=>{
        try{
            const response=await axios.post('http://localhost:8080/updateMerchantStatus',null,{params:{id,status}});
            if(response.status === 200) {
                setMerchants((prevMerchants)=>
                prevMerchants.map((merchant)=>
                merchant.id === id ? { ...merchant,status:status}:merchant
                )
                );
            }
        }catch(error){
            console.error("Error While Updating Merchant Status",error);
            setError("Failed To Update Status");
        }

    };
 
  return (
    <div>
              {error && <p className="error">{error}</p>}
        <table>
            <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Email</th>
                <th>Business Name</th>
                <th>Status</th>
            </tr>
            </thead>
            <tbody>
                {merchants.map(merchant =>(
                    <tr key={merchant.id}>
                        <td>{merchant.id}</td>
                        <td>{merchant.name}</td>
                        <td>{merchant.email}</td>
                        <td>{merchant.businessName}</td>
                        <td>{merchant.status}</td>
                        <td><button onClick={()=>updateMerchantStatus(merchant.id,'Approved')} disabled={merchant.status==='Approved'}>Approve</button></td>
                        <td><button onClick={()=>updateMerchantStatus(merchant.id,'Rejected')} disabled={merchant.status==='Rejected'}>Reject</button></td>
                    </tr>
                ))}
            </tbody>

        </table>

    </div>
  )
}

export default ApproveForm