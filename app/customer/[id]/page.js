import Link from "next/link";

export default async function CustomerDetailPage({ params }) {
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';
  
  try {
    const data = await fetch(`${API_BASE}/customer/${params.id}`, { cache: "no-store" });
    
    if (!data.ok) {
      return (
        <div className="m-4">
          <h1 className="text-2xl font-bold text-red-600">Customer Not Found</h1>
          <p>The requested customer could not be found.</p>
          <Link href="/customer" className="text-blue-600 hover:underline">
            ← Back to Customer List
          </Link>
        </div>
      );
    }
    
    const customer = await data.json();
    
    return (
      <div className="m-4 max-w-2xl">
        <div className="mb-4">
          <Link href="/customer" className="text-blue-600 hover:underline">
            ← Back to Customer List
          </Link>
        </div>
        
        <div className="bg-white border border-gray-300 rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Customer Details</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Customer Name
                </label>
                <p className="text-lg font-semibold text-blue-800">
                  {customer.name}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Member Number
                </label>
                <p className="text-lg font-mono bg-gray-100 px-3 py-2 rounded">
                  #{customer.memberNumber}
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Date of Birth
                </label>
                <p className="text-lg">
                  {new Date(customer.dateOfBirth).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Age
                </label>
                <p className="text-lg">
                  {Math.floor((new Date() - new Date(customer.dateOfBirth)) / (365.25 * 24 * 60 * 60 * 1000))} years old
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Interests
            </label>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-lg text-blue-800">
                {customer.interests}
              </p>
            </div>
          </div>
          
          {customer.createdAt && (
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="text-sm text-gray-500">
                <p>Member since: {new Date(customer.createdAt).toLocaleDateString()}</p>
                {customer.updatedAt && customer.updatedAt !== customer.createdAt && (
                  <p>Last updated: {new Date(customer.updatedAt).toLocaleDateString()}</p>
                )}
              </div>
            </div>
          )}
          
          <div className="mt-8 flex space-x-4">
            <Link 
              href="/customer"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition duration-200"
            >
              Back to Customer List
            </Link>
            <Link 
              href={`/customer/edit/${customer._id}`}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition duration-200"
            >
              Edit Customer
            </Link>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div className="m-4">
        <h1 className="text-2xl font-bold text-red-600">Error</h1>
        <p>Failed to load customer details.</p>
        <Link href="/customer" className="text-blue-600 hover:underline">
          ← Back to Customer List
        </Link>
      </div>
    );
  }
}