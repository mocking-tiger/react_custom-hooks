import { useNetwork } from "../hooks/use-network";

const UseNetwork = () => {
  const handleNetworkChange = (online: Navigator) => {
    alert(online ? "ネットワーク起動" : "ネットワークシャットダウン");
  };

  const onLine = useNetwork(handleNetworkChange);

  return (
    <div>
      <h1>{onLine ? "オンライン" : "オフライン"}</h1>
    </div>
  );
};

export default UseNetwork;
