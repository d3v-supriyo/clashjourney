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
            <Section title="Ores Table">
                <table className="w-full border-collapse border border-amber-50 text-center text-amber-50">
                    <thead>
                        <tr>
                            <th className="border border-amber-50 font-semibold px-3 py-2">
                                Equipments Lvl.
                            </th>
                            <th className="border border-amber-50 font-semibold px-3 py-2 ">
                                <Image
                                    src="/images/ores/Shiny Ore.png"
                                    width={50}
                                    height={50}
                                    alt="Shiny Ore"
                                    className="h-10 w-auto object-contain sm:h-44 sm:w-44"
                                />
                            </th>
                            <th className="border border-amber-50 font-semibold px-3 py-2 ">
                                <Image
                                    src="/images/ores/Glowy Ore.png"
                                    width={50}
                                    height={50}
                                    alt="Glowy Ore"
                                    className="h-10 w-auto object-contain sm:h-44 sm:w-44"
                                />
                            </th>
                            <th className="border border-amber-50 font-semibold px-3 py-2 ">
                                <Image
                                    src="/images/ores/Starry Ore.png"
                                    width={50}
                                    height={50}
                                    alt="Starry Ore"
                                    className="h-10 w-auto object-contain sm:h-44 sm:w-44"
                                />
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 2</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">120</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 3</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">240</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">20</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 4</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">400</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 5</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">600</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 6</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">840</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">100</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 7</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">1120</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 8</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">1440</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 9</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">1800</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">200</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">10*</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 10</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">1900</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 11</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">2000</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 12</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">2100</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">400</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">20*</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 13</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">2200</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 14</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">2300</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 15</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">2400</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">600</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">30*</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 16</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">2500</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 17</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">2600</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 18</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">2700</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">600</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">50*</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 19</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">2800</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 20</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">2900</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 21</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">3000</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">600</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">100*</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 22</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">3100</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 23</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">3200</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 24</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">3300</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">600</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">120*</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 25</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">3400</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 26</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">3500</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">--</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">--</td>
                        </tr>
                        <tr>
                            <td className="border border-amber-50 font-semibold px-3 py-2">Lvl. 27</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">3600</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2">600</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">150*</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr className="bg-gray-700">
                            <td className="border border-amber-50 font-semibold px-3 py-2">Total</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">56,060</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">3,720</td>
                            <td className="border border-amber-50 font-semibold px-3 py-2 ">480*</td>
                        </tr>
                    </tfoot>
                </table>
                <p className="font-bold text-purple-400 mt-4">*Only Eipc/Legendery Equipments need Starry Ore to Upgrade</p>
            </Section>
        </main>
    );
}
