import Link from "next/link";

export default function StartButton() {
    return (
        <Link
            href="/simulation"
            className="rounded-full bg-[#1F2A6B] px-4 py-2 text-white hover:bg-[#18225A]"
        >
            เริ่มการทดสอบ
        </Link>
    );
}