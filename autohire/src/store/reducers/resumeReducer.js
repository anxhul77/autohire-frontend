
const initialState = {
    isUploading: false,
    totalFiles: 0,
    uploadProgress: 0,
    uploadedResumes: [],
    uploadErrors: [],
    uploadStatus: 'idle',       
};

export const resumeReducer = (state = initialState, action) => {
    switch (action.type) {
        
        case 'RESUME_UPLOAD_START':
            
            return {
                ...initialState, 
                isUploading: true,
                totalFiles: action.payload.totalFiles,
                uploadStatus: 'in_progress',
            };

        case 'RESUME_UPLOAD_REQUEST':
            
            return {
                ...state,
               
            };

        case 'RESUME_UPLOAD_SUCCESS':
          
            return {
                ...state,
                uploadProgress: state.uploadProgress + 1,
                uploadedResumes: [...state.uploadedResumes, action.payload.data],
            };

        case 'RESUME_UPLOAD_FAIL':
           
            return {
                ...state,
                uploadProgress: state.uploadProgress + 1,
                uploadErrors: [...state.uploadErrors, action.payload.error],
            };

        case 'RESUME_UPLOAD_COMPLETE':
      
            const finalStatus = state.uploadErrors.length > 0 ? 'error' : 'complete';
            return {
                ...state,
                isUploading: false,
                uploadStatus: finalStatus,
            };

        default:
            return state;
    }
};