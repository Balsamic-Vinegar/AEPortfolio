import Image from "next/image";
import Link from "next/link"
import WorkDisplay from "@/app/components/selectedWorkDisplay";

export default function Home() {
    return (
        <>
            <main className="flex flex-col items-center justify-center">
                <section className="relative w-full h-screen">
                    <div className="hidden lg:block absolute inset-0">
                        <Image
                            src="/mainBannerDesktop.JPG"
                            alt="Desktop banner"
                            fill
                            style={{ objectFit: "cover" }}
                            priority
                        />
                    </div>

                    <div className="block lg:hidden absolute inset-0">
                        <Image
                            src="/mainBannerMobile.JPG"
                            alt="Mobile banner"
                            fill
                            style={{ objectFit: "cover" }}
                            priority
                        />
                    </div>
                    <nav className="absolute top-2 right-2 z-10 lg:hidden">
                        <Link className="text-l font-semibold text-shadow-neutral-950" href="/selectedWork">SELECTED WORK</Link>
                        <Link className="text-l font-semibold text-shadow-neutral-950 pl-4" href="/about">ABOUT</Link>
                    </nav>
                    <nav className="absolute top-6 left-8 z-10 w-full hidden lg:block">
                        <Link className="text-xl font-normal text-[#F5E4D7]" href="/selectedWork">SELECTED WORK</Link>
                        <Link className="text-xl font-normal text-[#F5E4D7] pl-6" href="/about">CONTACT | ABOUT</Link>
                    </nav>
                    <div className="absolute bottom-20 left-4 z-10 p-4">
                        <h1 className="text-5xl font-bold text-[#F5E4D7] lg:text-6xl">WALTER-HEARTWELL WHITE</h1>
                        <h2 className="text-3xl font-normal text-[#F5E4D7] lg:text-4xl">Theatre and Performance Design</h2>
                    </div>
                </section>
                <p className="max-w-xl mx-auto px-5 text-lg leading-relaxed tracking-wide text-[#2A2E45] text-center mt-6">
                    Hi, I'm Walter-White, a Theatre and Performance Designer based in America.
                </p>
                <section className="w-full">
                    <WorkDisplay/>
                </section>
            </main>
        </>
    );
}