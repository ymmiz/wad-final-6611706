import Customer from "@/models/Customer";
import dbConnect from "@/lib/db";

export async function GET(request, { params }) {
  try {
    const { id } = params;
    await dbConnect();
    const customer = await Customer.findById(id);
    
    if (!customer) {
      return new Response("Customer not found", { status: 404 });
    }
    
    return Response.json(customer);
  } catch (error) {
    return new Response("Failed to fetch customer", { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    await dbConnect();
    const body = await request.json();
    
    const customer = await Customer.findByIdAndUpdate(id, body, { new: true });
    
    if (!customer) {
      return new Response("Customer not found", { status: 404 });
    }
    
    return Response.json(customer);
  } catch (error) {
    return new Response("Failed to update customer", { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    await dbConnect();
    const customer = await Customer.findByIdAndDelete(id);
    
    if (!customer) {
      return new Response("Customer not found", { status: 404 });
    }
    
    return Response.json({ message: "Customer deleted successfully" });
  } catch (error) {
    return new Response("Failed to delete customer", { status: 500 });
  }
}