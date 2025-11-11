import React from "react";
import newsimg from '../assets/photo-1593642532871-8b12e02d091c.jpg';


const NewsCard = () => {
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition duration-300">
      {/* Featured Image */}
      <div className="relative">
        <img
          src={newsimg} 
          alt="News Cover"
          className="w-full h-48 object-cover"
        />
        {/* Category Badge */}
        <span className="absolute top-4 left-4 bg-[#008751] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
          Politics
        </span>
      </div>

      {/* News Content */}
      <div className="p-6">
        {/* Headline */}
        <h2 className="text-xl font-bold text-gray-900 leading-snug">
          Nigeria to Strengthen Electoral Reforms Ahead of 2027 Elections
        </h2>

        {/* Excerpt */}
        <p className="text-gray-600 text-sm mt-3 leading-relaxed line-clamp-3">
          The Federal Government has announced new strategies to improve transparency
          and voter confidence in the upcoming elections, focusing on digital systems
          and citizen engagement across all states.
        </p>

        {/* Author and Meta Info */}
        <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
          <div>
            <p className="font-medium text-gray-700">By <span className="text-[#008751]">Saka Idris</span></p>
            <p>Nov 10, 2025</p>
          </div>
          <div className="flex items-center gap-1">
            <span>4 min read</span>
          </div>
        </div>

        {/* Read More Link */}
        <div className="mt-5">
          <a
            href="#"
            className="inline-block text-[#008751] font-semibold hover:underline transition"
          >
            Read More →
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
