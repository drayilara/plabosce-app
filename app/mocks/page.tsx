"use client";

import MockLists from "@/components/mock/MockLists";
import StartMock from "@/components/mock/StartMock";
import { useRouter } from "next/navigation";
import { useState } from "react";

const page = () => {
  const [mockDisplay, setMockDisplay] = useState("startMock");
  const router = useRouter();
  const mocks = [
    {
      mockNo: "1",
      state: "Complete",
    },
    {
      mockNo: "2",
      state: "Not Started",
    },
  ];

  const navigateToMock = (mockNo) => {
    router.push(`/mocks/${mockNo}`);
  };
  return (
    <>
      {mockDisplay === "startMock" && (
        <StartMock handleOnclick={() => setMockDisplay("mockList")} />
      )}
      {mockDisplay === "mockList" && (
        <MockLists
          handleNavigateBack={() => setMockDisplay("startMock")}
          mocks={mocks}
          navigateToMock={navigateToMock}
        />
      )}
    </>
  );
};

export default page;
