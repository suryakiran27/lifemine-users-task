import { createSlice } from "@reduxjs/toolkit";

interface UsersInterface {
    currentPage: number;
    itemsPerPage: number;
}

const initialState: UsersInterface = {
    currentPage: 1,
    itemsPerPage: 5
}

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        setCurrentPage: (state, action) => {
            state.currentPage = action.payload
        },
        setItemsPerPage: (state, action) => {
            state.itemsPerPage = action.payload
        }
    }
})

export const { setCurrentPage, setItemsPerPage } = userSlice.actions;
export default userSlice.reducer;