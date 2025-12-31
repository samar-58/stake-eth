import { useAccount, useConnection, useDisconnect, useEnsAvatar, useEnsName } from "wagmi";

export default function Account() {
const {address, isConnected} = useConnection();
const {disconnect} = useDisconnect();
    return (
        <div>
      <button onClick={() => disconnect()} className="bg-red-500 text-white px-4 py-2 rounded-md">Disconnect {address}</button></div>
    );
}