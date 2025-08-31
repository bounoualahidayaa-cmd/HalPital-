import React from "react";

const StatCard = ({
  title,
  value,
  icon,
  trend = "+12%",
  trendUp = true,
  color = "bg-teal-500",
  delay,
}) => {
  // Extract base color name from the provided color class
  const baseColor = color.split("-")[1] || "teal";

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="relative overflow-hidden rounded-xl shadow-lg bg-white dark:bg-slate-800 group hover:shadow-xl transition-all duration-300"
    >
      {/* Color accent top bar */}
      <div className={`h-1 w-full ${color}`}></div>

      <div className="p-6">
        {/* Card content grid layout */}
        <div className="flex justify-between items-start">
          {/* Left content: Title and value */}
          <div className="flex flex-col">
            <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
              {title}
            </h4>
            <p className="text-3xl font-bold text-slate-800 dark:text-white">
              {value}
            </p>

            {/* Trend indicator */}
            <div className="flex items-center mt-2">
              <span
                className={`text-xs font-medium ${
                  trendUp ? "text-green-500" : "text-red-500"
                }`}
              >
                {trend}
              </span>
              <i
                className={`fa-solid fa-trend-${
                  trendUp ? "up" : "down"
                } text-xs ml-1 ${trendUp ? "text-green-500" : "text-red-500"}`}
              ></i>
              <span className="text-xs text-slate-400 dark:text-slate-500 ml-1">
                vs last month
              </span>
            </div>
          </div>

          {/* Right content: Icon */}
          <div
            className={`flex items-center justify-center w-14 h-14 rounded-lg bg-${baseColor}-100 dark:bg-${baseColor}-900/20`}
          >
            {icon ? (
              <i
                className={`fa-solid ${icon} text-xl text-${baseColor}-500 dark:text-${baseColor}-400`}
              />
            ) : (
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center bg-${baseColor}-500`}
              >
                <span className="text-white font-bold text-sm">
                  {title.charAt(0)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Decorative element */}
      <div
        className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-${baseColor}-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      ></div>
    </div>
  );
};

export default StatCard;
