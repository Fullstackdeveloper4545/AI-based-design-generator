import React, { useState, useEffect, useCallback, useRef } from "react";
import ReactDOM from "react-dom";

interface ConfirmationModalProps {
	isOpen: boolean;
	message: string;
	onCancel: () => void;
	onConfirm: () => void;
}

const useConfirmationModal = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [onConfirm, setOnConfirm] = useState<(() => void) | null>(null);
	const [message, setMessage] = useState("");

	const openModal = useCallback((confirmCallback: () => void, confirmMessage: string) => {
		setIsOpen(true);
		setOnConfirm(() => confirmCallback);
		setMessage(confirmMessage);
	}, []);

	const closeModal = () => {
		setIsOpen(false);
		setOnConfirm(null);
		setMessage("");
	};

	const confirmAction = () => {
		if (onConfirm) onConfirm();
		closeModal();
	};

	return {
		isOpen,
		openModal,
		closeModal,
		confirmAction,
		message,
	};
};

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
	isOpen,
	message,
	onCancel,
	onConfirm,
}) => {
	const modalRef = useRef<HTMLDivElement>(null);

	const handleClickOutside = (event: MouseEvent) => {
		if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
			onCancel();
		}
	};

	useEffect(() => {
		if (isOpen) {
			document.addEventListener("mousedown", handleClickOutside);
		} else {
			document.removeEventListener("mousedown", handleClickOutside);
		}
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [isOpen, onCancel]);

	if (!isOpen) return null;

	return ReactDOM.createPortal(
		<div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
			<div ref={modalRef} className="bg-white p-6 rounded-lg shadow-lg">
				<p className="mb-4 text-black dark:text-white">{message}</p>
				<div className="flex justify-end space-x-4">
					<button
						onClick={onCancel}
						className="px-4 py-2 text-black bg-gray-200 hover:bg-gray-300 rounded"
					>
						Cancel
					</button>
					<button
						onClick={onConfirm}
						className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded"
					>
						Confirm
					</button>
				</div>
			</div>
		</div>,
		document.body
	);
};

const useConfirm = () => {
	const { isOpen, openModal, closeModal, confirmAction, message } = useConfirmationModal();

	const ConfirmationModalComponent = () => (
		<ConfirmationModal
			isOpen={isOpen}
			message={message}
			onCancel={closeModal}
			onConfirm={confirmAction}
		/>
	);

	return [openModal, ConfirmationModalComponent] as const;
};

export default useConfirm;
