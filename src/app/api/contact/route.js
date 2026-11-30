import axios from "axios";
import { NextResponse } from "next/server";

const CONTACT_API_URL = "https://brandbnalo.com/api/form/add";
const PLATFORM_EMAIL = "aryaindustry36@gmail.com";

export const runtime = "nodejs";

export async function POST(request) {
    let body;

    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { success: false, message: "Invalid request body." },
            { status: 400 }
        );
    }

    const requiredFields = ["name", "phone", "product"];
    if (
        !body ||
        typeof body !== "object" ||
        Array.isArray(body) ||
        requiredFields.some(
            (field) =>
                typeof body[field] !== "string" || !body[field].trim()
        ) ||
        ["email", "message", "place"].some(
            (field) =>
                body[field] !== undefined &&
                typeof body[field] !== "string"
        )
    ) {
        return NextResponse.json(
            { success: false, message: "Please complete all required fields." },
            { status: 400 }
        );
    }

    const email = body.email?.trim() || "";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json(
            { success: false, message: "Please provide a valid email address." },
            { status: 400 }
        );
    }

   

    const payload = {
        platform:
            typeof body.platform === "string"
                ? body.platform.slice(0, 512)
                : "",
        platformEmail: PLATFORM_EMAIL,
         supplierToken: "6a29506d0dd27bd1398dd5f8",
        name: body.name.trim(),
        phone: body.phone.trim(),
        email,
        place: body.place?.trim().slice(0, 200) || "N/A",
        product: body.product.trim(),
        message: body.message?.trim() || "",
    };

    try {
        const { data } = await axios.post(CONTACT_API_URL, payload, {
            timeout: 15000,
        });

        if (!data?.success) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        typeof data?.message === "string"
                            ? data.message
                            : "The enquiry could not be submitted. Please try again.",
                },
                { status: 502 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        const responseMessage = error.response?.data?.message;

        return NextResponse.json(
            {
                success: false,
                message:
                    (typeof responseMessage === "string" && responseMessage) ||
                    "Unable to submit your enquiry right now. Please try again.",
            },
            { status: 502 }
        );
    }
}
