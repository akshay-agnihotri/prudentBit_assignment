import { usePatients } from "@/hooks/usePatients";
import Image from "next/image";
import React from "react";

const Header = () => {
  const { pagination } = usePatients();
  return (
    <div className="max-w-[1728px] relative lg:h-[152px] py-[23px] lg:py-0  flex items-center justify-between mx-auto bg-[var(--primary-blue)]  overflow-hidden">
      <div className="relative z-[10] flex flex-col gap-[8px] pl-[41px] text-white">
        <h1 className="font-manrope text-2xl sm:text-3xl lg:text-[40px] font-bold leading-[100%] tracking-[0%]  lg:h-[55px]">
          Patient Directory
        </h1>
        <p className="font-manrope text-[24px] font-normal leading-[100%] tracking-[0%]  max-w-[977px] h-[30px] flex items-center">
          {pagination.total > 0
            ? `${pagination.total} Patient Found`
            : "Manage your patient database"}
        </p>
      </div>
      <Image
        src="/header.svg"
        alt="Header-Pattern"
        width={800}
        height={800}
        className="absolute w-[300px] h-[118px] sm:w-[400px] sm:h-[157px] md:w-[600px] md:h-[236px] lg:w-[949.3883666992188px] lg:h-[374.0000915527344px] right-[-50px]"
      />
    </div>
  );
};

export default Header;
