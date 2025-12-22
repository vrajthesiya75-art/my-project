import React, { useState, useEffect, useRef } from "react";
import "./EmploymentHistory.css"; // Your CSS file (provided below)

const EmploymentHistory = () => {
  const [employmentEntries, setEmploymentEntries] = useState([
    { id: 1, isCurrent: false },
    { id: 2, isCurrent: false },
    { id: 3, isCurrent: false },
  ]);

  const containerRef = useRef(null);

  // Ripple effect function
  const createRipple = (event) => {
    const button = event.currentTarget;
    const ripple = document.createElement("span");
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.classList.add("ripple");

    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  // Add new employment entry
  const addEmployment = (e) => {
    createRipple(e);
    setEmploymentEntries((prev) => [
      ...prev,
      { id: prev.length + 1, isCurrent: false },
    ]);
  };

  // Handle Present Now checkbox
  const handlePresentNow = (id, checked) => {
    setEmploymentEntries((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, isCurrent: checked } : entry
      )
    );
  };

  useEffect(() => {
    // Apply ripple to all buttons
    const buttons = containerRef.current?.querySelectorAll("button");
    buttons?.forEach((btn) => {
      btn.addEventListener("click", createRipple);
    });

    return () => {
      buttons?.forEach((btn) => {
        btn.removeEventListener("click", createRipple);
      });
    };
  }, [employmentEntries]);

  return (
    <div className="flex flex-col gap-8" ref={containerRef}>
      {/* Fresher Checkbox */}
      <div className="border flex shadow-sm rounded-md p-5 items-start">
        <div>
          <input type="checkbox" name="isFresher" className="mr-3" />
        </div>
        <label className="ml-2">I can confirm I have had No previous employment</label>
      </div>

      {/* Employment History Header */}
      <div className="border shadow-sm rounded-md">
        <div className="sm:flex sm:justify-between w-full px-5 pt-5 mb-3 items-center">
          <h3 className="mb-5 sm:mb-0">Employment History</h3>
          <button
            onClick={addEmployment}
            className="MuiButton-outlinedPrimary gap-2"
          >
            Add More Employment History <i className="tabler-plus mie-1"></i>
          </button>
        </div>
        <div className="w-full h-px bg-gray-300 my-2"></div>
        <div className="mt-2">
          <div className="my-3 px-5 leading-7">
            <p>
              Please complete in FULL starting with your most recent employment and cover back to aged 18 including any gaps and reasons. Please select ‘<strong>add more employment</strong>’ tab, if you require more space.
            </p>
          </div>
        </div>
      </div>

      {/* Employment Entries */}
      {employmentEntries.map((entry, index) => (
        <div key={entry.id} className="border shadow-sm rounded-md p-5">
          <div className="flex justify-between">
            <div className="flex">
              <h3>{entry.id}</h3>
              {index === 0 && <span className="ms-1 text-red-700">*</span>}
            </div>
          </div>

          <div className="w-full sm:flex justify-between gap-8 mt-8">
            {/* Start Date */}
            <div className="w-full sm:w-1/2 mb-8 sm:mb-0">
              <label className="MuiFormLabel-root">Start Date</label>
              <input
                type="date"
                defaultValue={
                  index === 0 ? "2014-05-14" :
                  index === 1 ? "2010-11-11" :
                  index === 2 ? "2006-05-14" : ""
                }
                className="MuiInputBase-input"
              />
            </div>

            {/* End Date + Present Now */}
            <div className="w-full sm:w-1/2 mb-8 sm:mb-0 flex flex-col gap-1">
              <div>
                <label className="MuiFormLabel-root">End Date</label>
                <input
                  type="date"
                  defaultValue={
                    entry.isCurrent ? "" :
                    index === 0 ? "2015-05-04" :
                    index === 1 ? "2011-12-28" :
                    index === 2 ? "2009-02-03" : ""
                  }
                  disabled={entry.isCurrent}
                  className="MuiInputBase-input"
                />
              </div>
              <label>
                <input
                  type="checkbox"
                  checked={entry.isCurrent}
                  onChange={(e) => handlePresentNow(entry.id, e.target.checked)}
                />
                <span className="ml-2">Present Now</span>
              </label>
            </div>
          </div>

          {/* Company & Address */}
          <div className="w-full sm:flex justify-between gap-8 mt-8">
            <div className="w-full sm:w-1/2">
              <label className="MuiFormLabel-root">Company/Organisation name</label>
              <input
                type="text"
                defaultValue={index === 0 ? "test 2" : index === 1 ? "gfg" : index === 2 ? "test 1" : ""}
                className="MuiInputBase-input"
              />
            </div>
            <div className="w-full sm:w-1/2">
              <label className="MuiFormLabel-root">Company/Organisation Address</label>
              <input
                type="text"
                defaultValue={index === 0 ? "dfdf" : index === 1 ? "gfg" : index === 2 ? "fdf" : ""}
                className="MuiInputBase-input"
              />
            </div>
          </div>

          {/* Job Title & Salary */}
          <div className="w-full sm:flex justify-between gap-8 mt-8">
            <div className="w-full sm:w-1/2">
              <label className="MuiFormLabel-root">Job title & Duties</label>
              <input
                type="text"
                defaultValue={index === 0 ? "dfd" : index === 1 ? "gfg" : index === 2 ? "dfd" : ""}
                className="MuiInputBase-input"
              />
            </div>
            <div className="w-full sm:w-1/2">
              <label className="MuiFormLabel-root">Salary on Leaving</label>
              <input
                type="text"
                defaultValue={index === 0 ? "dfdf" : index === 1 ? "fgf" : index === 2 ? "ghgh" : ""}
                className="MuiInputBase-input"
              />
            </div>
          </div>

          {/* Reason for Leaving */}
          <div className="w-full mt-8">
            <label className="MuiFormLabel-root">Reason For Leaving</label>
            <textarea
              rows="4"
              defaultValue={index === 0 ? "hghg" : index === 1 ? "gfg" : index === 2 ? "hghghgh" : ""}
              className="MuiInputBase-input"
            />
          </div>
        </div>
      ))}

      {/* Note */}
      <div className="flex justify-end items-end">
        <p className="text-sm text-gray-600">
          Please note all boxes with asterisk must be completed
        </p>
      </div>

      {/* Buttons */}
      <div className="flex w-full justify-between items-end">
        <button className="MuiButton-containedSecondary">Previous</button>
        <button className="MuiButton-containedPrimary">Submit</button>
      </div>
    </div>
  );
};

export default EmploymentHistory;