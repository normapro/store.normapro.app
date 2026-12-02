
import type { Metadata } from "next";
import InformesGridSection from "@/components/informes/InformesGridSection";
import HeaderSection from "@/components/HeaderSection";
import { pageMetadata } from "@/libs/seo";

export const metadata: Metadata = pageMetadata({ title: "Informes", path: "/informes" });

export default async function InformesPage() {
	return (
		<main className="w-full pb-10 md:pb-12">
			<HeaderSection text="Informes" variant="light" />

			<section className="max-w-7xl mx-auto px-6">
				<InformesGridSection showOnlyLastThree={false} />
			</section>
		</main>
	);
}
