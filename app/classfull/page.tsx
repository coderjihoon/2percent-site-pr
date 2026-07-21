import type { Metadata } from "next";
import TwoPercentSection from "@/components/home/TwoPercentSection";

export const metadata: Metadata = {
  title: "클래스풀",
  description:
    "교육·코칭·컨설팅 유료 과정을 운영하는 대표님을 위한 클래스 모객 서비스입니다.",
};

export default function ClassFullPage() {
  return <TwoPercentSection />;
}
