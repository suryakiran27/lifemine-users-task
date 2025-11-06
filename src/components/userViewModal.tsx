import { Modal } from 'antd';
import axios from 'axios';
import { useEffect, useState } from 'react';
import type { User } from '../types/tyeps';
import moment from 'moment';

const UserViewModal = (props: UserViewProps) => {
    const { isShow, close, userId } = props;
    const BASE_URL = import.meta.env.VITE_REACT_APP_API_URL;
    const [userData, setUserData] = useState<User>();

    const getUserDetails = async (id: string) => {
        const response = await axios.get(`${BASE_URL}/users/${id}`);
        if (response.status === 200) {
            setUserData(response?.data)
        }
    }
    useEffect(() => {
        getUserDetails(userId)
    }, [userId])

    return (
        <Modal
            open={isShow}
            title={<h3>{userData?.username} Details</h3>}
            onCancel={close}
            width={700}
            onOk={() => { }}
            footer={(_, { CancelBtn }) => (
                <>
                    <CancelBtn />
                </>
            )}
        >
            <div>
                <div className=''>
                    <div className='flex justify-between'>
                        <div></div>
                        <div className={`font-bold px-2 py-1 rounded-sm 
                            ${userData?.role === 'Admin' && 'bg-green-300' ||
                            userData?.role === "Editor" && 'bg-yellow-300' ||
                            userData?.role === 'Viewer' && 'bg-cyan-500'}`}>{userData?.role}</div>
                    </div>
                    <div className='mt-3'>
                        <div><strong>Name</strong> : {userData?.name}</div>
                        <div><strong>User Name</strong>  : {userData?.username}</div>
                        <div><strong>Email</strong> : {userData?.email}</div>
                        <div><strong>Phone</strong> : {userData?.phone}</div>
                        <div><strong>website</strong> : <a href={userData?.website}>{userData?.website}</a> </div>
                    </div>
                </div>
                <div className='mt-3'>
                    <strong>Skills :</strong>
                    {userData?.skills?.length && <div className='flex gap-4'>
                        {
                            userData?.skills.map((skill, id) => (
                                <div key={id}>{skill}</div>
                            ))
                        }
                    </div>}
                </div>
                <div className='mt-3'>
                    <strong>Available time slots :</strong>
                    <div>
                        {userData?.availableSlots?.length && <div className='flex gap-4'>
                            {
                                userData?.availableSlots.map((slot, id) => (
                                    <div key={id}>{moment(slot).format("dddd, MMMM Do YYYY, h:mm:ss a")}</div>
                                ))
                            }
                        </div>}
                    </div>
                </div>
                <div className='mt-3'>
                    <strong>Address and company details :</strong>
                    <div>
                        {userData?.availableSlots?.length && <div className='flex gap-4'>
                            <div className='flex-col'> <strong>Street</strong>
                                <div className=''> {userData?.address?.street}</div>
                            </div>
                            <div className='flex-col'> <strong>City</strong>
                                <div>{userData?.address?.city}</div>
                            </div>

                            <div className='flex-col'> <strong>Zip Code</strong>
                                <div> {userData?.address?.zipcode}</div>
                            </div>
                            <div className='flex-col'> <strong>Company Name</strong>
                                <div> {userData?.company?.name}</div>
                            </div>
                        </div>}
                    </div>
                </div>
            </div>
        </Modal>
    )
}

export default UserViewModal;

type UserViewProps = {
    isShow: boolean;
    close: () => void;
    userId: string;

}