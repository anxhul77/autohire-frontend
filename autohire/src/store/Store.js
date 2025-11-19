import { configureStore } from "@reduxjs/toolkit";
import { errorReducer } from "./reducers/errorReducer";
import { authReducer } from "./reducers/authReducer";

import { roomsReducer } from "./reducers/roomReducer";
import { resumeReducer } from "./reducers/resumeReducer";
export const store=configureStore({
    reducer:{
        auth:authReducer,
        error:errorReducer,
        resume:resumeReducer,
        room:roomsReducer
    }

})