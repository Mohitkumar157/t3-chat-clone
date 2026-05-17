
import { redirect } from "next/navigation";
import UserProfileMenu from "./component/UserProfileMenu";
import { getLoggedInUser } from "./actions/actions";


export default async function Home() {
    const loggedInUser =  await getLoggedInUser()
  
  if(!loggedInUser){
    return redirect("/sign-in");
  }
  if(loggedInUser){
    return redirect("/chat")
  }
  return (
   <div className="flex justify-between items-center">
    Hello world
    <UserProfileMenu user={loggedInUser.user}/>
    </div>
  );
}
