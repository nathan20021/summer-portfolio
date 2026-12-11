import { useState } from "react";
import Link from "next/link";
import * as React from "react";
import Image from "next/image";
import { FaBars } from "react-icons/fa";
import { NextRouter } from "next/router";
type props = {
  router: NextRouter;
};

const Nav = ({ router }: props) => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  return (
    <>
      {!router.pathname.startsWith("/admin") && (
        <nav className="relative flex flex-wrap items-center justify-between px-4 py-7 z-50 bg-[#202020]">
          <div className="container pl-4 pr-8 mx-auto flex flex-wrap items-center justify-between">
            <div className="w-full relative flex justify-between lg:w-auto lg:static lg:block lg:justify-start">
              <Link
                href="/"
                className="text-lg font-bold leading-relaxed flex justify-center gap-2 items-center mr-4 py-2 whitespace-nowrap uppercase text-white"
              >
                <Image
                  src={"/viz-logo-no-grad.png"}
                  width={25}
                  height={25}
                  style={{ borderRadius: "10%" }}
                  alt="viz-logo"
                />
                Nathan Luong
              </Link>
              <button
                className="text-white cursor-pointer text-xl leading-none px-3 py-1 border border-solid border-transparent rounded bg-transparent block lg:hidden outline-none focus:outline-none"
                type="button"
                onClick={() => setNavbarOpen(!navbarOpen)}
              >
                <FaBars />
              </button>
            </div>
            <div
              className={
                "lg:flex flex-grow items-center" +
                (navbarOpen ? " flex" : " hidden")
              }
              id="example-navbar-danger"
            >
              <ul className="flex flex-col lg:flex-row list-none lg:ml-auto">
                <li className="nav-item">
                  <Link
                    href="/"
                    className="px-3 py-2 flex items-center text-sm uppercase font-bold leading-snug text-white hover:opacity-75"
                  >
                    <span className="ml-2">Portfolio</span>
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    href="/linktree"
                    className="px-3 py-2 flex items-center text-sm uppercase font-bold leading-snug text-white hover:opacity-75"
                  >
                    <span className="ml-2">LinkTree</span>
                  </Link>
                </li>
                <div className="hidden select-none lg:flex lg:justify-center lg:items-center text-[#aaaaaa]">
                  |
                </div>

                <li className="nav-item">
                  <Link
                    href="/blogs"
                    className="px-3 py-2 flex items-center text-sm uppercase font-bold leading-snug text-white hover:opacity-75"
                  >
                    <span className="ml-2">Blog</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      )}
    </>
  );
};

export default Nav;
