import Section from "@/components/Section";
import Image from "next/image";

export const metadata = {
    title: "Ores Calc",
};

export default function OresCalc() {
    return (
        <main className="mx-auto mb-8 max-w-7xl text-center">
            <h1 className="font-supercell text-xl font-bold text-amber-400 sm:text-3xl my-6">
                Ores Calculation
            </h1>
            <Section title="Ores Calculation Table">
                <table className="w-full border-collapse border border-amber-50 text-center text-amber-50">
                    <thead>
                        <tr>
                            <th className="border border-amber-50 font-semibold px-3 py-2">
                                Equipments Lvl.
                            </th>
                            <th className="border border-amber-50 font-semibold px-3 py-2">
                                <Image
                                    src="/images/ores/Shiny Ore.png"
                                    height={32}
                                    width={32}
                                    alt="Shiny Ore"
                                    className="inline-block h-10 w-auto align-baseline sm:h-44 sm:w-44"
                                />
                                Shiny Ore
                            </th>
                            <th className="border border-amber-50 font-semibold px-3 py-2">
                                <Image
                                    src="/images/ores/Glowy Ore.png"
                                    width={50}
                                    height={50}
                                    alt="Glowy Ore"
                                    className="h-4 w-4 object-contain sm:h-44 sm:w-44"
                                />
                                Glowy Ore
                            </th>
                            <th className="border border-amber-50 font-semibold px-3 py-2">
                                <Image
                                    src="/images/ores/Starry Ore.png"
                                    width={50}
                                    height={50}
                                    alt="Starry Ore"
                                    className="h-4 w-4 object-contain sm:h-44 sm:w-44"
                                />
                                Starry Ore(Epic Only)
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 1</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 2</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 3</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 4</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 5</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 6</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 7</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 8</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 9</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">10</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 10</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 11</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 12</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">20</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 13</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 14</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 15</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">30</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 16</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 17</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 18</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">50</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 19</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 20</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 21</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">100</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 22</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 23</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 24</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">120</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 25</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 26</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Level 26</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2"></td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">150</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Total</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">56,060</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">3,720</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">480</td>
                        </tr>
                    </tfoot>
                </table>
            </Section>
        </main>
    );
}
