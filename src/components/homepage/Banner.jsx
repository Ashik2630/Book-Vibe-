import React from "react";
import bannerImg from '../../assets/book.png'

const Banner = () => {
  return (
    <div className="hero bg-base-200 min-h-[70vh] rounded-2xl my-8 container mx-auto">
      <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between">
        <img
          src={bannerImg}
          className="max-w-sm rounded-lg"
        />
        <div>
          <h1 className="text-6xl font-bold mb-10">Books to freshen up <br /> your bookshelf</h1>
          <button className="btn bg-[#23BE0A] text-white px-6 py-6">View The List</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
