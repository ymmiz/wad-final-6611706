"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

export default function CustomerPage() {
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';
  const { register, handleSubmit, reset } = useForm();
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchCustomers() {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/customer`);
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to fetch customers: ${errorText}`);
      }
      
      const c = await response.json();
      setCustomers(c);
      setError('');
    } catch (error) {
      console.error("Failed to fetch customers:", error);
      setError(`Failed to load customers: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  const createCustomer = async (data) => {
    try {
      setLoading(true);
      setError('');
      
      // Convert date string to proper format
      const customerData = {
        ...data,
        dateOfBirth: new Date(data.dateOfBirth),
        memberNumber: parseInt(data.memberNumber)
      };

      console.log("Sending customer data:", customerData);

      const response = await fetch(`${API_BASE}/customer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(customerData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to create customer: ${errorText}`);
      }

      const result = await response.json();
      console.log("Customer created:", result);
      
      await fetchCustomers();
      reset();
    } catch (error) {
      console.error("Error creating customer:", error);
      setError(`Failed to create customer: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const updateCustomer = (data) => {
    const customerData = {
      ...data,
      dateOfBirth: new Date(data.dateOfBirth),
      memberNumber: parseInt(data.memberNumber)
    };

    fetch(`${API_BASE}/customer/${editingCustomer._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(customerData),
    }).then(() => {
      fetchCustomers();
      setEditingCustomer(null);
      reset();
    });
  };

  const deleteById = (id) => async () => {
    if (!confirm("Are you sure you want to delete this customer?")) return;
    
    await fetch(`${API_BASE}/customer/${id}`, {
      method: "DELETE",
    });
    fetchCustomers();
  };

  const startEdit = (customer) => {
    setEditingCustomer(customer);
    // Format date for input field
    const formattedDate = new Date(customer.dateOfBirth).toISOString().split('T')[0];
    reset({
      name: customer.name,
      dateOfBirth: formattedDate,
      memberNumber: customer.memberNumber,
      interests: customer.interests
    });
  };

  const cancelEdit = () => {
    setEditingCustomer(null);
    reset();
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded m-4">
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {loading && (
        <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded m-4">
          Loading...
        </div>
      )}
      
      <div className="flex flex-row gap-4">
      <div className="flex-1 w-64">
        <h2 className="text-xl font-bold m-4">
          {editingCustomer ? "Edit Customer" : "Add New Customer"}
        </h2>
        <form onSubmit={handleSubmit(editingCustomer ? updateCustomer : createCustomer)}>
          <div className="grid grid-cols-2 gap-4 m-4 w-1/2">
            <div>Name:</div>
            <div>
              <input
                name="name"
                type="text"
                {...register("name", { required: true })}
                className="border border-black w-full p-1"
              />
            </div>
            
            <div>Date of Birth:</div>
            <div>
              <input
                name="dateOfBirth"
                type="date"
                {...register("dateOfBirth", { required: true })}
                className="border border-black w-full p-1"
              />
            </div>
            
            <div>Member Number:</div>
            <div>
              <input
                name="memberNumber"
                type="number"
                {...register("memberNumber", { required: true })}
                className="border border-black w-full p-1"
              />
            </div>
            
            <div>Interests:</div>
            <div>
              <input
                name="interests"
                type="text"
                placeholder="e.g., movies, football, gym, gaming"
                {...register("interests", { required: true })}
                className="border border-black w-full p-1"
              />
            </div>
            
            <div className="col-span-2 space-x-2">
              <input
                type="submit"
                value={editingCustomer ? "Update" : "Add"}
                className="bg-blue-800 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
              />
              {editingCustomer && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-full"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
      
      <div className="border m-4 bg-slate-300 flex-1 w-64">
        <h1 className="text-2xl p-4">Customers ({customers.length})</h1>
        <div className="p-4">
          {customers.length === 0 ? (
            <p>No customers found.</p>
          ) : (
            <ul className="space-y-2">
              {customers.map((customer) => (
                <li key={customer._id} className="border border-gray-400 p-3 bg-white rounded">
                  <div className="flex justify-between items-start">
                    <div>
                      <Link href={`/customer/${customer._id}`} className="font-bold text-blue-600 hover:underline text-lg">
                        {customer.name}
                      </Link>
                      <div className="text-sm text-gray-600 mt-1">
                        <div>Member #: {customer.memberNumber}</div>
                        <div>DOB: {new Date(customer.dateOfBirth).toLocaleDateString()}</div>
                        <div>Interests: {customer.interests}</div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button 
                        className="bg-yellow-500 hover:bg-yellow-400 text-white px-2 py-1 rounded text-sm"
                        onClick={() => startEdit(customer)}
                      >
                        ✏️ Edit
                      </button>
                      <button 
                        className="bg-red-500 hover:bg-red-400 text-white px-2 py-1 rounded text-sm" 
                        onClick={deleteById(customer._id)}
                      >
                        ❌ Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}