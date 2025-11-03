// src/hooks/useApi.js

import { useState, useEffect, useCallback } from 'react';

/**
 * A generic hook to make API calls.
 * @param {function} apiFunc - The API service function (e.g., getProductById)
 */
const useApi = (apiFunc) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * The function to execute the API call.
   * Any arguments passed to this function will be passed to the apiFunc.
   */
  const request = useCallback(async (...args) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiFunc(...args);
      setData(response.data);
      return response.data;
    } catch (err) {
      const errMsg = err.response?.data?.message || 'An error occurred.';
      setError(errMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [apiFunc]);

  return {
    data,
    isLoading,
    error,
    request,
  };
};

export default useApi;

/*
  --- Example Usage in a Component ---

  import useApi from '../hooks/useApi';
  import { getProductById } from '../services/productService';

  const MyComponent = () => {
    const { id } = useParams();
    const { data: product, isLoading, error, request: fetchProduct } = useApi(getProductById);

    useEffect(() => {
      fetchProduct(id);
    }, [id, fetchProduct]);

    if (isLoading) return <AppSpinner />;
    if (error) return <ErrorAlert message={error} />;

    return <div>{product.name}</div>
  }
*/