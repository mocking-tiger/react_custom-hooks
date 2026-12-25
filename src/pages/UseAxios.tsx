import { useAxios } from "../hooks/use-axios";

const UseAxios = () => {
  const { loading, data, error, refetch } = useAxios({
    url: "https://jsonplaceholder.typicode.com/posts",
  });
  console.log(
    `Loading: ${loading}\nError:${error}\nData:${JSON.stringify(data)}`,
  );
  return (
    <div>
      <h1>{data && data.status}</h1>
      <h2>{loading && "Loading"}</h2>
      <button onClick={refetch}>refetch</button>
    </div>
  );
};

export default UseAxios;
