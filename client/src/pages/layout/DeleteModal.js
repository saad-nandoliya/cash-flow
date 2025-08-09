import React, { useState } from "react";
import { toast } from "react-toastify"

const generateCaptcha = () => {
    return Math.floor(1000 + Math.random() * 9000).toString();
};

const DeleteModal = ({ onDelete }) => {
    const [showModal, setShowModal] = useState(false);
    const [captchaValue, setCaptchaValue] = useState("");
    const [captchaError, setCaptchaError] = useState("");
    const [generatedCaptcha, setGeneratedCaptcha] = useState("");

    const handleShowModal = () => {
        setGeneratedCaptcha(generateCaptcha());
        setShowModal(true);
        setCaptchaValue("");
        setCaptchaError("");
    };

    const handleHideModal = () => {
        setShowModal(false);
    };

    const handleDelete = () => {


        if (captchaValue === generatedCaptcha) {
            onDelete();
            handleHideModal();
        } else {
            toast.success(`Please enter ${generatedCaptcha} to confirm deletion`)
            setCaptchaError(`Please enter ${generatedCaptcha} to confirm deletion`)
        }
    };

    const handleChange = (e) => {
        setCaptchaValue(e.target.value);
        setCaptchaError("");
    };

    return (
        <>
            <button
                onClick={handleShowModal}
                className="text-red-500 hover:text-red-600 transition duration-300"
            >
                <i className="fas fa-trash-alt "></i>
            </button>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
                    <div className="bg-white rounded-md shadow-2xl w-full max-w-md overflow-hidden">
                        {/* Header */}
                        <div className="px-6 py-4 border-b bg-gray-100">
                            <h3 className="text-lg font-semibold text-gray-900">Confirm Deletion</h3>
                        </div>

                        {/* Body */}
                        <div className="px-6 py-5">
                            <p className="text-sm text-gray-600 mb-4">
                                To delete, please enter <span className="font-bold text-gray-900">{generatedCaptcha}</span> in the field below.
                            </p>
                            <input
                                type="text"
                                value={captchaValue}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4C5AE7] focus:border-transparent"
                                placeholder="Enter captcha"
                            />
                            {captchaError && (
                                <p className="mt-2 text-sm text-red-600">{captchaError}</p>
                            )}

                        </div>

                        {/* Footer */}
                        <div className="px-6 py-4 border-t bg-gray-50 flex justify-end gap-3">
                            <button
                                onClick={handleHideModal}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] rounded-md hover:from-[#4a58e5] hover:to-[#5F6FFF] shadow-md hover:shadow-lg transition"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default DeleteModal;
