
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        let tag = searchParams.get("tag");

        if (!tag) {
            return NextResponse.json(
                { error: "Player tag is required" },
                { status: 400 }
            );
        }

        // Remove # and spaces, then encode the player tag
        tag = tag.trim().replace(/^#/, "").toUpperCase();

        const token = process.env.COC_API_TOKEN;

        if (!token) {
            return NextResponse.json(
                { error: "Clash of Clans API token is missing" },
                { status: 500 }
            );
        }

        const res = await fetch(
            `https://cocproxy.royaleapi.dev/v1/players/%23${encodeURIComponent(tag)}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/json",
                },
                cache: "no-store",
            }
        );

        const data = await res.json();

        if (!res.ok) {
            console.error("Clash API error:", res.status, data);

            return NextResponse.json(
                {
                    error: data.message || "Failed to fetch player",
                    reason: data.reason || data.type || "Unknown error",
                },
                { status: res.status }
            );
        }

        return NextResponse.json(data);

    } catch (error) {
        console.error("Server error:", error);

        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
