import { Api } from "../../components/network/api";

export const authenticateRegisterUser =
  (userData, reset, toast, navigate, setloading) =>
  async (dispatch) => {
    try {
      setloading(true);
      console.log(userData)
       const payload = {
  name: userData["register-username"],
  email: userData["register-email"],    
  password: userData["register-password"],
   image: "default.png",   
  role: (userData["role"].toUpperCase())
};   
      
      const { data } = await Api.post(
        "/public/user/register",
        payload,
        { withCredentials: true } 
      );

      dispatch({
        type: "LOGIN_USER",
        payload: data,
      });

      localStorage.setItem("auth", JSON.stringify(data));

      toast.success("Login successful");
      reset();
      navigate("/");

    } catch (error) {
      toast.error(error?.response?.data?.message || "Internal server error");
    } finally {
      setloading(false);
    }
  };

export const getAuthStatus = () => async (dispatch) => {
  try {
    console.log("ran")
    const { data } = await Api.post("/jwt/verify",{},{ withCredentials: true } ); 
  
    dispatch({
      type: "CHECK_AUTH",
      payload: data, 
    });
  } catch (error) {
    dispatch({
      type: "CHECK_AUTH_ERROR",
      payload: null, 
    });
  }
};

export const loginUser =
  (userData, reset, toast, navigate, setloading) =>
  async (dispatch) => {
    try {
      setloading(true);
     console.log(userData)
     const payload = {
  name: userData["login-username"],
  password: userData["login-password"]
};
     console.log(payload)
      const { data } = await Api.post(
        "/public/user/login",
        payload,
        { withCredentials: true } 
      );

      
      dispatch({
        type: "LOGIN_USER",
        payload: data,
      });

      localStorage.setItem("auth", JSON.stringify(data));

      toast.success("Login successful");
      reset();
      navigate("/");

    } catch (error) {
      toast.error(error?.response?.data?.message || "Invalid credentials");
    } finally {
      setloading(false);
    }
  };
export const logoutUser = (toast, navigate) => async (dispatch) => {
  try {
    await Api.post("/logout", {}, { withCredentials: true });

    
    dispatch({ type: "LOGOUT_USER" });

    
    localStorage.removeItem("auth");

  

  } catch (error) {
    console.log(error);
    
  }


};

export const createRoom = (roomData) => async (dispatch) => {
  try {
    dispatch({ type: "ROOM_CREATE_REQUEST" });
   console.log("insidethunk",roomData)
    const res = await Api.post("/rooms", roomData, { withCredentials: true });

    dispatch({
      type: "ROOM_CREATE_SUCCESS",
      payload: res.data,
    });

    return res.data;

  } catch (err) {
    dispatch({
      type: "ROOM_CREATE_FAIL",
      payload: err.response?.data || "Error creating room",
    });
    throw err;
  }
};


export const getRoomsByManager = (managerId) => async (dispatch) => {
  try {
    dispatch({ type: "ROOM_LIST_REQUEST" });

    const res = await Api.get(`/rooms/${managerId}`);

    dispatch({
      type: "ROOM_LIST_SUCCESS",
      payload: res.data,
    });

    return res.data;

  } catch (err) {
    dispatch({
      type: "ROOM_LIST_FAIL",
      payload: err.response?.data || "Error fetching rooms",
    });
    throw err;
  }
};




export const uploadResumeFile = (payload) => async (dispatch) => {
    const { file, roomId, managerId, uploadedBy } = payload;
    console.log(roomId)
      console.log(uploadedBy)
    const fileKey = file.name; 

    try {
      
        dispatch({ 
            type: "RESUME_UPLOAD_REQUEST", 
            payload: { fileKey, fileName: file.name } 
        });

        const formData = new FormData();
        formData.append('file', file);
        formData.append('roomId', roomId);
        formData.append('managerId', managerId);
        formData.append('uploadedBy', uploadedBy);

        const res = await Api.post(
            "/resume/upload", 
            formData,
            { 
                headers: { 'Content-Type': 'multipart/form-data' },
                withCredentials: true 
            }
        );

        alert("File Uploaded Sucessfully")
        dispatch({
            type: "RESUME_UPLOAD_SUCCESS",
            payload: { fileKey, data: res.data },
        });

        return res.data;

    } catch (err) {
        const errorMsg = err.response?.data?.message || `Failed to upload ${file.name}`;
        
        dispatch({
            type: "RESUME_UPLOAD_FAIL",
            payload: { fileKey, error: errorMsg },
        });
        
      
        throw new Error(errorMsg); 
    }
};

export const uploadMultipleResumes = (files, uploadDetails) => async (dispatch) => {
    
    dispatch({ 
        type: "RESUME_UPLOAD_START", 
        payload: { totalFiles: files.length } 
    });

    for (const file of files) {
        const payload = {
            file: file,
            roomId: uploadDetails.roomId,
            managerId: uploadDetails.managerId,
            uploadedBy: uploadDetails.uploadedBy,
        };
        
        try {
            await dispatch(uploadResumeFile(payload));
        } catch (e) {
            console.error(`Error uploading ${file.name}:`, e.message);
        }
    }
    
    
    dispatch({ type: "RESUME_UPLOAD_COMPLETE" });
};