import { useEffect } from "react"
import UserTable from "./components/UserTable"
import { useAppDispatch, useAppSelector } from "../../../store/hooks"
import { fetchUser } from "../../../store/adminUserSlice";

const Users = () => {
  const dispatch = useAppDispatch();
  const { users } = useAppSelector((store) => store.user);
  useEffect(() => {
    dispatch(fetchUser())
    
  }, [users])
  
  
  return (
    <div>
      <UserTable users={ users} />
    </div>
  )
}

export default Users