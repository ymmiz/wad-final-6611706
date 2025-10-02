import Customer from "@/models/Customer";
import dbConnect from "@/lib/db";

export async function GET() {
  try {
    await dbConnect();
    const customers = await Customer.find();
    return Response.json(customers);
  } catch (error) {
    console.error("Error fetching customers:", error);
    return new Response("Failed to fetch customers", { status: 500 });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    console.log("Creating customer with data:", body);
    
    const customer = new Customer(body);
    await customer.save();
    console.log("Customer created successfully:", customer);
    
    return Response.json(customer);
  } catch (error) {
    console.error("Error creating customer:", error);
    return new Response(JSON.stringify({ error: error.message }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { _id, ...updateData } = body;
    const customer = await Customer.findByIdAndUpdate(_id, updateData, { new: true });
    if (!customer) {
      return new Response("Customer not found", { status: 404 });
    }
    return Response.json(customer);
  } catch (error) {
    return new Response("Failed to update customer", { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return new Response("Customer ID is required", { status: 400 });
    }
    
    const customer = await Customer.findByIdAndDelete(id);
    if (!customer) {
      return new Response("Customer not found", { status: 404 });
    }
    
    return Response.json({ message: "Customer deleted successfully" });
  } catch (error) {
    return new Response("Failed to delete customer", { status: 500 });
  }
}