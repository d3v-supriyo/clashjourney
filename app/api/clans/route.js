
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);

        const tag = searchParams.get("tag");
        const name = searchParams.get("name");

        const token = process.env.COC_API_TOKEN;

        if (!token) {
            return NextResponse.json(
                { error: "Clash of Clans API token is missing" },
                { status: 500 }
            );
        }

        let apiUrl;

        // Search by clan name
        if (name) {
            apiUrl = `https://cocproxy.royaleapi.dev/v1/clans?name=${encodeURIComponent(name.trim())}&limit=20`;
        }

        // Search by clan tag
        else if (tag) {
            const cleanTag = tag.trim().replace(/^#/, "").toUpperCase();

            if (!cleanTag) {
                return NextResponse.json(
                    { error: "Invalid clan tag" },
                    { status: 400 }
                );
            }

            apiUrl = `https://cocproxy.royaleapi.dev/v1/clans/%23${encodeURIComponent(cleanTag)}`;
        }

        else {
            return NextResponse.json(
                { error: "Please provide a clan tag or clan name" },
                { status: 400 }
            );
        }

        const response = await fetch(apiUrl, {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: "application/json",
            },
            cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
            return NextResponse.json(
                {
                    error: data.message || "Failed to fetch clan data",
                },
                { status: response.status }
            );
        }

        return NextResponse.json(data);

    } catch (error) {
        console.error("Clan API Error:", error);

        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
