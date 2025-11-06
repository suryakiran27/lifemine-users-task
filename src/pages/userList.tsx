import { useEffect, useMemo, useState } from 'react';
import { CommonTable } from '../components/table';
import type { ColumnDef } from '@tanstack/react-table';
import { CiTrash } from "react-icons/ci";
import { CiRead } from "react-icons/ci";
import { CiEdit } from "react-icons/ci";
import { useNavigate } from 'react-router-dom';
import { useDebounce } from '../hooks/useDebounce';
import ReactPaginate from 'react-paginate';
import UserViewModal from '../components/userViewModal';
import type { SelectOptions, User } from '../types/tyeps';
import axios from 'axios';
import { Input, Select } from 'antd';
import Loader from '../components/loader';
import { toast } from 'react-toastify';
import ConfirmationModal from '../components/confirmationModal';
import { NoDatFound } from '../components/no-data-found';
import { useDispatch } from 'react-redux';
import { setCurrentPage, setItemsPerPage } from '../features/users/usersSlice';
import { useAppSelector } from '../features/hooks';

const UserList = () => {
    const navigate = useNavigate();
    const BASE_URL = import.meta.env.VITE_REACT_APP_API_URL;
    const dispatch = useDispatch();
    const { currentPage, itemsPerPage } = useAppSelector((state) => state.users)

    // const [searchValue, setSearchValue] = useState('');
    const [showViewModal, setShowViewModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [usersData, setUsersData] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedData, setSelectedData] = useState<SelectedOptions>({
        selectedId: "",
        search: "",
        status: "",
        role: "",
    });
    const [sortField, setSortField] = useState<string>("name");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const debouncedSearch = useDebounce(selectedData?.search, 500);

    const getUsers = async () => {
        try {
            setIsLoading(true)
            const { status, role, } = selectedData;

            const query: Record<string, any> = {
                _sort: sortField,
                _order: sortOrder
            };

            if (role) query.role = role;
            if (status !== undefined && status !== "") query.isActive = String(status) === 'active' ? true : false;

            const response = await axios.get(`${BASE_URL}/users`, { params: query });
            if (response.status === 200) {
                setUsersData(response?.data)
                setIsLoading(false)
            }
        } catch (error) {
            setUsersData([])
            setIsLoading(false)
        }
    };

    useEffect(() => {
        getUsers();
    }, [debouncedSearch, sortField, sortOrder, selectedData?.role, selectedData?.status])

    const handleSortChange = (field: string) => {
        if (sortField === field) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortOrder("asc");
        }
    };

    // filtering users by search using name and email
    const filteredUsers = useMemo(() => {
        if (!debouncedSearch) return usersData;
        return usersData.filter((product) => product.name.toLowerCase().includes(debouncedSearch.toLowerCase()))
    }, [debouncedSearch, usersData])

    const pageCount = Math.ceil(filteredUsers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginateUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage)

    const viewModal = (id: string) => {
        setSelectedData((prev) => ({
            ...prev,
            selectedId: id
        }));
        setShowViewModal(true)
    }

    const refreshHandler = () => {
        setSelectedData({
            selectedId: "",
            search: "",
            status: "",
            role: "",
        })
        setSortField('name')
        setSortOrder('asc')
        getUsers()
    }

    const deleteUser = async (id: string) => {
        try {
            const response = await axios.delete(`${BASE_URL}/users/${id}`);
            if (response.status === 200) {
                toast.success('User deleted successfully!')
                getUsers()
            } else {
                toast.error('User is not deleted')
            }
        } catch (error) {
            console.log(error);
        }
    }

    const deletUserHandler = (id: string) => {
        setShowDeleteModal(true);
        setSelectedData((prev) => ({
            ...prev,
            selectedId: id
        }))
    }

    const columns: ColumnDef<User>[] = [
        { accessorKey: "name", header: "Name" },
        { accessorKey: "username", header: "Username" },
        { accessorKey: "email", header: "Email" },
        { accessorKey: "role", header: "Role" },
        {
            header: "Active Status",
            cell: ({ row }) => (
                <span className={''}>
                    {row.original.isActive ? "Active" : "Inactive"}
                </span>
            ),
        },
        {
            header: "Actions",
            cell: ({ row }) => (
                <div className="flex gap-4">
                    <div className="cursor-pointer" onClick={() => viewModal(row.original.id)}><CiRead size={15} /></div>
                    <div className="cursor-pointer" onClick={() => { navigate(`/edit-user/${row.original.id}`) }}><CiEdit size={15} /></div>
                    <div className="cursor-pointer" onClick={() => deletUserHandler(row.original.id)}><CiTrash size={15} /></div>
                </div>
            ),
        },
    ];

    return (
        <div className="p-6">
            <div className='flex items-center justify-between'>
                <div className='flex gap-4 items-center'>
                    <div>
                        <label htmlFor="">Search Name or Email</label>
                        <Input type='text'
                            value={selectedData?.search}
                            onChange={(e) => {
                                setSelectedData((prev) => ({
                                    ...prev, search: e.target.value
                                }))
                            }}
                            placeholder='Search users' />
                    </div>
                    <div>
                        <label htmlFor="">Select Status</label>
                        <div>
                            <Select
                                value={selectedData?.status}
                                onChange={(value: string) => {
                                    console.log('status:', value);
                                    setSelectedData((prev) => ({
                                        ...prev,
                                        status: value
                                    }))
                                }}
                                options={statusOptions}
                                style={{ width: 150 }}
                            />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="">Select Role</label>
                        <div>
                            <Select
                                value={selectedData?.role}
                                onChange={(value) => {
                                    console.log('role:', value);
                                    setSelectedData((prev) => ({
                                        ...prev,
                                        role: value
                                    }))
                                }}
                                options={roleOptions}
                                style={{ width: 150 }}
                            />
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="">Sort by Name & Email</label>
                        <div className='flex gap-3'>
                            <button
                                onClick={() => handleSortChange("name")}
                                className="border px-3 py-1 rounded bg-gray-100 hover:bg-gray-200"
                            >
                                Name ({sortField === "name" ? sortOrder : "asc"})
                            </button>
                            <button
                                onClick={() => handleSortChange("email")}
                                className="border px-3 py-1 rounded bg-gray-100 hover:bg-gray-200"
                            >
                                Email ({sortField === "email" ? sortOrder : "asc"})
                            </button>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="">Number Per Page</label>
                        <div>
                            <Select
                                value={itemsPerPage}
                                onChange={(value) => {
                                    dispatch(setItemsPerPage(value))
                                }}
                                options={itemsPerPageOptions}
                                style={{ width: 80 }}
                            />
                        </div>
                    </div>
                    <div className='mt-5'>
                        <button className='font-bold' onClick={refreshHandler}>Refresh</button>
                    </div>
                </div>
                <div>
                    <button className='font-bold mt-4' onClick={() => navigate('/add-user')}>Create New User</button>
                </div>
            </div>
            <div className=''>
                {isLoading ? <Loader /> : <div>
                    <CommonTable data={paginateUsers} columns={columns} />
                    {paginateUsers.length === 0 && <NoDatFound message='No User Found' />}

                    <div>
                        <div className="">
                            <ReactPaginate
                                breakLabel="..."
                                pageCount={pageCount}
                                nextLabel=">"
                                pageRangeDisplayed={3}
                                previousLabel="<"
                                onPageChange={(pages) => {
                                    dispatch(setCurrentPage(pages.selected + 1))
                                }}
                                renderOnZeroPageCount={null}
                                forcePage={currentPage - 1}
                                containerClassName={"pagination"}
                                pageClassName={"page-item"}
                                pageLinkClassName={"page-link"}
                                activeClassName={"active"}
                                previousClassName={"page-item"}
                                previousLinkClassName={"page-link"}
                                nextClassName={"page-item"}
                                nextLinkClassName={"page-link"}
                                breakClassName={"page-item"}
                                breakLinkClassName={"page-link"}
                            />
                        </div>
                    </div>
                </div>}
                <UserViewModal
                    userId={`${selectedData?.selectedId}`}
                    isShow={showViewModal}
                    close={() => { setShowViewModal(false) }}
                />
                <ConfirmationModal
                    isShow={showDeleteModal}
                    onHide={() => setShowDeleteModal(false)}
                    okHandler={() => deleteUser(`${selectedData?.selectedId}`)}
                    message='user'
                />
            </div>
        </div>
    )
}

export default UserList;

const statusOptions: SelectOptions[] = [
    { label: "Active", value: "active" },
    { label: "In-Active", value: "in-active" },

]

const roleOptions: SelectOptions[] = [
    { label: "Admin", value: "Admin" },
    { label: "Editor", value: "Editor" },
    { label: "Viewer", value: "Viewer" },
]

type SelectedOptions = {
    selectedId?: string;
    search?: string;
    status?: string;
    role?: string;
};

const itemsPerPageOptions: { label: number, value: number }[] = [
    { label: 5, value: 5 },
    { label: 10, value: 10 },
    { label: 15, value: 15 },
]