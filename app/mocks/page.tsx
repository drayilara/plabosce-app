"use client";

import MockLists from "@/components/mock/MockLists";
import StartMock from "@/components/mock/StartMock";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {mockData} from   "@/lib/constants";
import {getMocksCompletedByUser} from "@/lib/db/prod";
import {useAuth} from "@/context/AuthContext"
import updateMocksWithCompleted from "@/lib/updateMocksWithCompleted"

const page = () => {
  const [mockDisplay, setMockDisplay] = useState("startMock");
  const [mocks, setMocks] = useState(mockData)
  const router = useRouter();
  const {user} = useAuth()

  useEffect(() => {
      const work = async () => {
          if (user) {
              const mocksCompleted = await getMocksCompletedByUser(user.id)
              const updatedMocks = updateMocksWithCompleted(mockData, mocksCompleted)
              setMocks(updatedMocks)
          }
      }

      work();
  }, [user])


  const navigateToMock = (id) => {
    router.push(`/mocks/${id}`);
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
