import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@mui/material";

const blogs = [
  {
    id: 1,
    title: "CREATE YOUR OWN",
    context: "Upload your images & create your own.",
    image: "",
    btn1: "Custom Skin",
  },
  {
    id: 2,
    title: "PROTECTIVE CASES",
    context: "Protect your valuable devices.",
    image: "",
    btn1: "Custom Skin",
  },
  {
    id: 3,
    title: "GAMING SKINS",
    context: "Level up your gaming gear with the original skin.",
    image: "",
    btn1: "Custom Skin",
  },
  {
    id: 4,
    title: "MOUSEPADS",
    context: "Show off your passion while staying in the game.",
    image: "",
    btn1: "Custom Skin",
  },
];

const BlogList = () => {
  return (
    <div className="size-full space-y-4">
      <h4 className="text-xl md:text-3xl font-semibold text-center uppercase">
        Discover new trending
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {blogs.map((value) => (
          <div
            key={value.id}
            className="relative w-full object-cover overflow-hidden  shadow-2xl py-3"
          >
            <motion.div
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="relative"
            >
              <div className="w-full h-74 overflow-hidden ">
                <Image
                  alt="blog"
                  src="/images/banner.webp"
                  width={400}
                  height={400}
                  className="w-full h-74 object-cover hover:scale-110 duration-500 ease-in-out cursor-pointer"
                />
              </div>
            </motion.div>
            <div className="flex items-center justify-between gap-3 mt-2 px-4">
              <div className="font-oxygen">
                <h5 className="font-bold "> {value.title}</h5>
                <p className="text-xs">{value.context}</p>
              </div>
              <Button
                sx={{ fontWeight: "bold", color: "white" }}
                variant="contained"
              >
                SEE ALL
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogList;
