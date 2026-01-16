import { X } from 'lucide-react';
import React, { useEffect } from 'react';

interface ToastProps {
    message: string | null;
    type?: 'success' | 'error' | 'info';
    onClose: () => void;
    duration?: number;
}

const Toast: React.FC<ToastProps> = ({
    message,
    type = 'success',
    onClose,
    duration = 3000,
}) => {
    useEffect(() => {
        if (!message) return;

        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [message]);

    if (!message) {
        return null;
    }

    const colors = {
        success: 'bg-green-600 text-white',
        error: 'bg-red-600 text-white',
        info: 'bg-blue-600 text-white',
    };

    return (
        <div className="animate-slide-in fixed top-5 right-5 z-50 flex items-center rounded-lg px-4 py-3 shadow-lg">
            <div
                className={`flex items-center gap-2 rounded-lg px-4 py-2 ${colors[type]}`}
            >
                <span className="font-medium">{message}</span>

                <button onClick={onClose} className="ml-2 hover:opacity-80">
                    <X size={18} />
                </button>
            </div>
        </div>
    );
};

export default Toast;
