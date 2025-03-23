"use client";

import MockLists from "@/components/mock/MockLists";
import StartMock from "@/components/mock/StartMock";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {mockData} from   "@/lib/constants";
import {getMocksCompletedByUser} from "@/lib/db/prod";
import {useAuth} from "@/context/AuthContext"
import transformStaticMockWithDb from "@/lib/updateMocksWithCompleted";
import { toast } from "react-hot-toast";


const page = () => {
  const [mockDisplay, setMockDisplay] = useState("startMock");
  const [mocks, setMocks] = useState(mockData)
  const router = useRouter();
  const {user} = useAuth()

  useEffect(() => {
      const work = async () => {
          if (user) {
              const mocksCompleted = await getMocksCompletedByUser(user.id)
              const updatedMocks = transformStaticMockWithDb(
                mockData,
                mocksCompleted
              );
              setMocks(updatedMocks)
          }
      }

      work();
  }, [user])


  const navigateToMock = (mock) => {
    if(mock.completed) {
      toast(<div>
        <span>You have already completed this mock, you cannot re-take it.</span> 
              <br /> 
        <span>You can view your result instead.</span>
      </div>,
       { duration: 5000 }
      );
      return;
    }
    router.push(`/mocks/${mock.id}`);
  };

  const navigateToResult = (e, id) => {
    e.stopPropagation();
    router.push(`/mocks/result/${id}`);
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
          navigateToResult={navigateToResult}
        />
      )}
    </>
  );
};

export default page;
