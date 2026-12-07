const STATUS_MESSAGES = {
    400: 'Invalid request.',
    401: 'Please sign in to continue.',
    403: 'You do not have permission to do this.',
    404: 'Requested data was not found.',
    408: 'Request timed out. Please try again.',
    429: 'Too many requests. Please slow down.',
    500: 'Server error. Please try again later.',
}


export function getErrorMessage(error){
    if(error.response){
        return (
            error.response.data?.message ||
            STATUS_MESSAGES[error.response.status] ||
            'Something Went Wronghhhh'
        )
    }


    if(error.code === 'ECONNABORTED') return STATUS_MESSAGES[408]

    if (error.request) return 'Network error. Check your internet connection.'
    return error.message || 'Something went wrong.'
}