import { useState, useCallback } from 'react';
import { useNotification } from '../context/NotificationContext';

export const useApi = (apiFunction) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { showNotification } = useNotification();

  const execute = useCallback(
    async (...args) => {
      try {
        setLoading(true);
        setError(null);
        const result = await apiFunction(...args);

        if (result.success) {
          setData(result.data || result);
          return result;
        } else {
          setError(result.error);
          showNotification(result.error, 'error');
          return result;
        }
      } catch (err) {
        setError(err.message);
        showNotification(err.message, 'error');
        return { success: false, error: err.message };
      } finally {
        setLoading(false);
      }
    },
    [apiFunction, showNotification]
  );

  return { data, loading, error, execute };
};
