import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { TaskModel } from "@/lib/models/task";

export async function GET(req: Request) {
  try {
    await connectDB();
    const userId = req.headers.get("id");

    const { searchParams } = new URL(req.url);
    const filter: Record<string, unknown> = { userId };

    const q = searchParams.get("q");
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
      ];
    }

    const status = searchParams.get("status");
    const priority = searchParams.get("priority");
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    const tasks = await TaskModel.find(filter).sort({ createdAt: -1 });
    return NextResponse.json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return NextResponse.json(
      { message: "Server error", error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const userId = req.headers.get("id");

    const body = await req.json();
    const { title, description, status, priority } = body;

    if (!title) {
      return NextResponse.json(
        { message: "Task title is required" },
        { status: 400 }
      );
    }

    const newTask = await TaskModel.create({
      title,
      description,
      status: status || "pending",
      priority: priority || "medium",
      userId,
    });

    return NextResponse.json(newTask);
  } catch (error) {
    console.error("Error creating task:", error);
    return NextResponse.json(
      { message: "Server error", error: (error as Error).message },
      { status: 500 }
    );
  }
}
