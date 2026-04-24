import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Status } from "../globals/types/type";
import { AppDispatch } from "./store";
import { APIWITHTOKEN } from "../http";
export interface IUser{
    id:string,
    username:string,
    email:string,
    phone:number
}
interface IInitialState{
    users:IUser[],
    status: Status

}

const initialState: IInitialState = {
  users: [],
  status: Status.LOADING,
};

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        setStatus(state: IInitialState, action: PayloadAction<Status>) {
            state.status=action.payload
        },
        setUsers(state: IInitialState, action: PayloadAction<IUser[]>) {
            state.users=action.payload
        },
        deleteUserById(state: IInitialState, action: PayloadAction<string>) {
            const index =state.users.findIndex((user) => user.id === action.payload)
            if (index !== -1) {
                state.users.splice(index,1)
            }
        }

    }
})

export const { setStatus, setUsers,deleteUserById } = userSlice.actions;

export default userSlice.reducer

export function fetchUser() {
    return async function fetchUserThunk(dispatch: AppDispatch) {
        const response = await APIWITHTOKEN.get("/auth/users");
        try {
            if (response.status == 200) {
              dispatch(setStatus(Status.SUCCESS));
              dispatch(setUsers(response.data.data));
            } else {
              dispatch(setStatus(Status.ERROR));
            }
         
        }
        catch {
            dispatch(setStatus(Status.ERROR));
        }
    }
    
}

export function deleteUser(id: string) {
  return async function fetchUserThunk(dispatch: AppDispatch) {
    try {
      const response = await APIWITHTOKEN.delete("/auth/users/" + id);
      if (response.status === 200) {
        dispatch(setStatus(Status.SUCCESS));
        dispatch(deleteUserById(id)); 
      } else {
        dispatch(setStatus(Status.ERROR));
      }
    } catch (error) {
      dispatch(setStatus(Status.ERROR));
    }
  };
}
