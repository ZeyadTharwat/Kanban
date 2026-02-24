export type ApiError = {
    statusCode: number;
    message: string;
    error?: string;
    response?:{
        data:{
            statusCode: number;
            message: string;
            error?: string;
        }
    }
};
