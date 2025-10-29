import React, { useState } from "react";
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
} from "@heroui/react";
import { Minus, Plus, CheckCircle2 } from "lucide-react";

const PRICE_PER_CARD = 750;
// const SHIPPING_COST = 50;

const PurchaseModal = ({
    isOpen,
    onClose,
    onProceed,
    isProcessing = false,
}) => {
    const [cardCount, setCardCount] = useState(1);

    const handleIncrease = () => setCardCount((prev) => prev + 1);
    const handleDecrease = () =>
        setCardCount((prev) => (prev > 1 ? prev - 1 : 1));
    const handleInputChange = (e) => {
        const value = e.target.value;
        // If the input is empty, reset to 1
        if (value.trim() === "") {
            setCardCount(1);
            return;
        }
        const parsed = parseInt(value, 10);
        // Allow only numbers greater than 0
        if (!isNaN(parsed) && parsed > 0) {
            setCardCount(parsed);
        }
    };

    const totalPrice = cardCount * PRICE_PER_CARD;

    return (
        <Modal isOpen={isOpen} onClose={onClose} backdrop="blur">
            <ModalContent className="rounded-xl bg-white w-96 p-1">
                <ModalHeader className="flex flex-col justify-center items-start gap-1 pt-6 pb-2">
                    <div className="flex items-center gap-2">
                        <div className="bg-[#605BFF] p-1 rounded-lg">
                            <svg
                                viewBox="0 0 24 28"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-6 h-6"
                            >
                                <path
                                    d="M10.17 15.83a4 4 0 0 1 0-5.66l1.18-1.17a4 4 0 0 1 5.66 5.66l-.95.95m-4.24 4.24a4 4 0 0 1-5.66-5.66l.95-.95"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold">Connect Cards</h2>
                    </div>
                    <p className="text-sm font-medium mt-1">
                        Purchase smart digital cards for your team
                    </p>
                </ModalHeader>

                <ModalBody className="flex flex-col gap-4 mt-2">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold">
                            Number of cards
                        </label>

                        <div className="flex items-center border rounded-md w-fit outline outline-1 outline-[#605BFF] overflow-hidden">
                            <button
                                onClick={handleDecrease}
                                className="p-2 hover:bg-gray-100 border-r border-[#605BFF40] focus:outline-none focus:ring-0"
                            >
                                <Minus className="w-4 h-4" />
                            </button>
                            <input
                                type="number"
                                value={cardCount}
                                onChange={handleInputChange}
                                min={1}
                                className="w-16 text-center border-none outline-none no-spinner px-2 py-1"
                            />
                            <button
                                onClick={handleIncrease}
                                className="p-2 hover:bg-[#605BFF20] border-l border-[#605BFF40] focus:outline-none focus:ring-0"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="text-sm text-gray-700">
                        <div className="flex justify-between">
                            <span>Price per card:</span>
                            <span className="font-semibold">
                                ₹{PRICE_PER_CARD}
                            </span>
                        </div>
                        {/* <div className="flex justify-between">
                            <span>Shipping:</span>
                            <span>₹{SHIPPING_COST}</span>
                        </div> */}
                        <hr className="my-2 border-gray-300" />
                        <div className="flex justify-between font-semibold text-black text-base">
                            <span>Total:</span>
                            <span className="font-semibold">₹{totalPrice}</span>
                        </div>
                    </div>

                    <div className="flex items-start gap-2 mt-1">
                        <CheckCircle2
                            className="w-7 h-7 mt-1"
                            color={"white"}
                            fill="#22c55e"
                        />
                        <p className="text-sm text-gray-700 leading-snug">
                            You'll be able to customize each card after purchase
                        </p>
                    </div>
                </ModalBody>

                <ModalFooter className="w-full flex justify-between items-center gap-3 pb-4">
                    <Button
                        variant="ghost"
                        onPress={onClose}
                        className="text-[#605BFF] font-medium rounded-lg border-1 w-1/3"
                    >
                        Cancel
                    </Button>
                    <Button
                        onPress={() => onProceed(totalPrice, cardCount)}
                        className="bg-[#605BFF] hover:bg-[#4f49c6] text-white px-4 py-2 rounded-lg font-medium w-2/3"
                        isLoading={isProcessing}
                        disabled={isProcessing}
                    >
                        {isProcessing
                            ? "Processing..."
                            : `Purchase ₹${totalPrice}`}
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

export default PurchaseModal;
