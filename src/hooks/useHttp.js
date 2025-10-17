import { useCallback, useEffect, useState } from "react";

async function sendHttpRequest(url, config) {
    const response = await fetch(url, config);
    const resData = await response.json();

    if(!response.ok){
        throw new Error( resData.message || "Something went wrong!"); 
    }

    return resData;
}


export default function useHttp(url, config, initialData) {
    const [ data, setData ] = useState(initialData);
    const [ isLoading, setIsLoading ] = useState(false);
    const [ error, setError ] = useState();

    function clearData() {
        setData(initialData);
    }

    const sendRequest = useCallback( 
        async function sendRequest(data) {
            setIsLoading(true);
            try{
                const resData = await sendHttpRequest(url, {...config, body: data});
                // If the request is a GET request, we don't need to pass data
                // as the second argument to sendHttpRequest
                // If the request is a POST request, we pass the data to the body
                // of the request
                // If the request is a PUT or DELETE request, we also pass the data
                // to the body of the request
                setData(resData);
            } catch (error){
                setError(error.message || "Something went wrong!");
            }
            setIsLoading(false);
        }, [url, config]
    ); 

    useEffect(() => {
        if (config && (config.method === "GET" || !config.method) || !config ) {
            sendRequest();
        }
         
    }, [sendRequest, config]);

    return {
        data,
        isLoading,
        error,
        sendRequest,
        clearData
    }
}