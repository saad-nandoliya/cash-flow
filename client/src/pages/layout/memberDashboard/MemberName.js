import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useParams } from 'react-router-dom';

const API = process.env.REACT_APP_URL;

const MemberName = () => {
    const [member, setMember] = useState([]);
    const { id } = useParams();

    useEffect(() => {
        fetchMemberById(id);
    }, [id]);

    const fetchMemberById = async (id) => {
        try {
            const res = await axios.get(`${API}/getMemberById/${id}`);
            setMember(res.data[0]);
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <div className="mb-6">
            <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Member Name <span className="text-red-500 text-xs">*</span></label>
                <input
                    type="text"
                    placeholder="Member Name"
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#5F6FFF]"
                    value={`${member.fname} ${member.mname} ${member.lname}`}
                    disabled
                    style={{ cursor: "not-allowed" }}
                />
            </div>
        </div>
    )
}

export default MemberName