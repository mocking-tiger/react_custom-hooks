import defaultAxios, { type AxiosResponse } from "axios";
import { useEffect, useState } from "react";

export const useAxios = (opts: any, axiosInstance = defaultAxios) => {
  const [state, setState] = useState<{
    loading: boolean;
    data: AxiosResponse | null;
    error: unknown;
  }>({
    loading: true,
    data: null,
    error: null,
  });

  const [trigger, setTrigger] = useState(0);

  const refetch = () => {
    setState({
      ...state,
      loading: true,
    });
    setTrigger(Number(Date.now()));
  };

  useEffect(() => {
    if (!opts.url) return;

    axiosInstance(opts)
      .then((data) => {
        setState({
          ...state,
          loading: false,
          data,
        });
      })
      .catch((error) => {
        setState({
          ...state,
          loading: false,
          error,
        });
      });
  }, [opts.url, trigger]);

  return { ...state, refetch };
};
