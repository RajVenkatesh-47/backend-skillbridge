import { FolderOpen } from 'lucide-react';
import Button from './Button';
import { Link } from 'react-router-dom';

export default function EmptyState({ message, actionText, actionLink }) {
    return (
        <div className="flex flex-col justify-center items-center h-64 w-full text-center">
            <FolderOpen className="h-12 w-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900">No Data Found</h3>
            <p className="text-gray-500 mt-2 max-w-sm">{message || "We couldn't find anything here."}</p>
            {actionText && actionLink && (
                <Link to={actionLink} className="mt-4">
                    <Button variant="outline">{actionText}</Button>
                </Link>
            )}
        </div>
    );
}
