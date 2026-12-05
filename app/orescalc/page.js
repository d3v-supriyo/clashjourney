import Section from "@/components/Section";
import Image from "next/image";

export const metadata = {
    title: "Ores Calc",
};

export default function OresCalc() {
    return (
        <main className="mx-auto mb-8 max-w-7xl text-center">
            <h1 className="font-supercell text-xl font-bold text-amber-400 sm:text-3xl">
                Ores Calculation
            </h1>
            <Section title="Ores Calculation Table">
                <table className="w-full border-collapse border border-amber-50 text-left text-amber-50">
                    <thead>
                        <tr>
                            <th className="border border-amber-50 font-semibold px-3 py-2">
                                Equipments Levels
                            </th>
                            <th className="border border-amber-50 font-semibold px-3 py-2">
                                <Image
                                    src="/images/TownHall/Town Hall 18.png"
                                    width={6}
                                    height={6}
                                    alt="Town Hall"
                                    className="h-4 w-4 object-contain sm:h-44 sm:w-44"
                                />
                                Shiney Ores</th>
                            <th className="border border-amber-50 font-semibold px-3 py-2">Glowy Ores</th>
                            <th className="border border-amber-50 font-semibold px-3 py-2">Stary Ores</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 1</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                        </tr>
                    </tbody>
                </table>
            </Section>
        </main>
    );
}
