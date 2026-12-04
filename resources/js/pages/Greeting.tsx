import { useEffect, useState } from 'react';

interface Props {
    hotel: string;
    guest: string;
    room: string;
    wifi: { ssid: string; password: string };
}

export default function Greeting({ hotel, guest, room, wifi }: Props) {
    const now = useNow();

    return (
        <main className="flex min-h-screen select-none overflow-hidden bg-white font-[Inter,sans-serif] text-[#1e2a2d]">
            <section className="flex min-w-0 flex-1 flex-col justify-between p-24">
                <div className="text-3xl font-semibold uppercase tracking-[0.32em] text-[#0b7f70]">{hotel}</div>

                <div className="flex flex-col gap-2">
                    <div className="mb-10 h-2 w-24 rounded bg-[#f2674a]" />
                    <div className="font-[Cormorant_Garamond,serif] text-7xl font-medium text-[#5e6b6e]">
                        Selamat datang,
                    </div>
                    <div className="font-[Cormorant_Garamond,serif] text-[15rem] leading-none font-semibold">
                        {guest}
                    </div>
                    <p className="mt-8 max-w-3xl text-[34px] leading-[1.5] text-[#5e6b6e]">
                        Semoga Anda merasa seperti di rumah. Semua yang Anda perlukan ada di layar berikutnya.
                    </p>
                </div>

                <div className="text-[28px] text-[#5e6b6e]">
                    Kamar <span className="font-semibold text-[#1e2a2d]">{room}</span>
                </div>
            </section>

            <aside className="relative flex w-[680px] shrink-0 flex-col justify-between overflow-hidden bg-[#0b7f70] px-20 py-24 text-white">
                <div className="absolute top-[220px] -right-[140px] size-[520px] rounded-full bg-[#22c1aa] opacity-55" />
                <div className="absolute top-[120px] right-[120px] size-[120px] rounded-full bg-[#f2674a]" />

                <div className="relative text-right">
                    <div className="text-7xl leading-none font-semibold">{now && time(now)}</div>
                    <div className="mt-3 text-[28px] opacity-90">{now && date(now)}</div>
                </div>

                <div className="relative rounded-3xl bg-white px-10 py-9 text-[#1e2a2d]">
                    <div className="text-2xl font-semibold uppercase tracking-[0.12em] text-[#0b7f70]">Wi-Fi tamu</div>
                    <div className="mt-3 text-[40px] font-semibold">{wifi.ssid}</div>
                    <div className="mt-2 text-[28px] text-[#5e6b6e]">Kata sandi: {wifi.password}</div>
                </div>
            </aside>
        </main>
    );
}

// null until mounted, so server and client markup match
function useNow() {
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        setNow(new Date());
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);

    return now;
}

const time = (d: Date) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
const date = (d: Date) => d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
