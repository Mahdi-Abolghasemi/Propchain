import { useEffect, useState } from "react";
import { ethers } from "ethers";

export const MyWallet = () => {
    const [wallet, setWallet] = useState({ myAddress: "", balance: "" });

    useEffect(() => {
        checkWallet();
    }, [])

    const checkWallet = async () => {
        let _signer;
        let _provider;
        let _balance;

        try {
            _provider = new ethers.BrowserProvider((window as any).ethereum);
            _signer = await _provider.getSigner();
            _balance = ethers.formatEther(await _provider.getBalance(_signer.address));


            setWallet({ myAddress: _signer.address, balance: _balance })
        }
        catch (ex) {
            console.error(ex)
        }
    }

    return (
        <div className="min-h-screen relative z-10">
            <main className="pt-16">
                <section className="py-16 px-4">
                    <div className="container mx-auto">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                            <div className="card">
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-md-6 mb-md-0">
                                            <span className="font-weight-bold blue-grey-text">
                                                My Address:
                                            </span>{" "}
                                            {wallet.myAddress}
                                        </div>
                                        <div className="col-md-6 mb-md-0">
                                            <span className="font-weight-bold blue-grey-text">
                                                Balance:
                                            </span>{" "}
                                            {parseFloat(wallet.balance).toFixed(2)} ETH
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}