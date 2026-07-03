import { AlertCircle } from 'lucide-react';
import Button from './Button';

export default function ErrorComponent({ message, onRetry }) {
    return (
        <div className="flex flex-col justify-center items-center h-64 w-full text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900">Oops! Something went wrong</h3>
            <p className="text-gray-500 mt-2 max-w-sm">{message || 'An unexpected error occurred.'}</p>
            {onRetry && (
                <Button onClick={onRetry} variant="outline" className="mt-4">
                    Try Again
                </Button>
            )}
        </div>
    );
}
