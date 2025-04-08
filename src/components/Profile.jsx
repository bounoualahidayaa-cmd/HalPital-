import { useAppContext } from "../contexts/AppApi";
import { useAuthContext } from "../contexts/AuthApi";

function Profile() {
  const { themeToggle } = useAppContext();
  const { logout, logoutLoading } = useAuthContext();
  return (
    <div>
      <div className="flex flex-col items-center">
        <button
          onClick={logout}
          className="p-2 border-2 rounded-lg font-semibold border-red-600 hover:bg-red-600 transition cursor-pointer"
        >
          Logout
        </button>
        {logoutLoading && (
          <div className="my-4">
            <l-cardio
              size="30"
              stroke="4"
              speed="1.5"
              color={themeToggle ? "white" : "black"}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
