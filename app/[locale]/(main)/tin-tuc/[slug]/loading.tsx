

export default function Loading() {
    return (
        <div className="min-h-screen bg-white animate-pulse">
            {/* Hero skeleton */}
            <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-16 lg:py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="h-5 w-32 bg-gray-700 rounded mb-8" />
                    <div className="space-y-3 mb-6">
                        <div className="h-10 bg-gray-700 rounded w-3/4" />
                        <div className="h-10 bg-gray-700 rounded w-1/2" />
                    </div>
                    <div className="flex gap-6">
                        <div className="h-5 w-40 bg-gray-700 rounded" />
                        <div className="h-5 w-28 bg-gray-700 rounded" />
                    </div>
                </div>
            </section>

            {/* Thumbnail skeleton */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                <div className="rounded-2xl overflow-hidden bg-gray-200 aspect-video" />
            </div>

            {/* Content skeleton */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-4">
                <div className="h-5 bg-gray-100 rounded w-full" />
                <div className="h-5 bg-gray-100 rounded w-full" />
                <div className="h-5 bg-gray-100 rounded w-5/6" />
                <div className="h-5 bg-gray-100 rounded w-full" />
                <div className="h-5 bg-gray-100 rounded w-4/5" />
                <div className="h-5 bg-gray-100 rounded w-full" />
                <div className="h-5 bg-gray-100 rounded w-3/4" />
            </div>
        </div>
    );
}
