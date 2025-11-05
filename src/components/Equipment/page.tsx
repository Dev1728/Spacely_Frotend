import React, { useState } from 'react';

const EquipmentComponent = () => {
  const [showEquipmentForm, setShowEquipmentForm] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);

  const equipmentList = [
    "Table & Chair",
    "Extra Light",
    "Boom Mic",
    "Headset",
    "Helicopter Tour of the City",
    "Premium Seating at Events",
    "Customizable Packages"
  ];

  const toggleEquipmentForm = () => {
    setShowEquipmentForm(!showEquipmentForm);
  };

  const handleEquipmentChange = (equipment: string) => {
    setSelectedEquipment(prev =>
      prev.includes(equipment)
        ? prev.filter(item => item !== equipment)
        : [...prev, equipment]
    );
  };

  return (
    <div className="w-full bg-white">
      <h4 className="text-2xl text-[#E18E47] font-semibold mb-3">Amenities</h4>
      <hr className="mb-4 border-gray-200" />

      {/* Default equipment list */}
      <ul className="list-disc list-inside text-black grid grid-cols-1 sm:grid-cols-2 gap-2">
        {equipmentList.map((equipment, index) => (
          <li key={index}>{equipment}</li>
        ))}
      </ul>

      {/* Selected Equipment */}
      {selectedEquipment.length > 0 && (
        <div className="mt-6">
          <h5 className="font-semibold text-[#D97A27]">Selected Amenities:</h5>
          <hr className="my-3 border-gray-200" />
          <ul className="list-disc list-inside text-black grid grid-cols-1 lg:grid-cols-2 gap-2">
            {selectedEquipment.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Add More Equipment Button */}
      <div className="flex justify-end mt-6">
        <button
          onClick={toggleEquipmentForm}
          className="px-4 py-2 bg-[#E18E47] text-white rounded-md hover:bg-[#cc6d2d] transition"
        >
          Request Amenities
        </button>
      </div>

      {/* Equipment Modal */}
      {showEquipmentForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="bg-[#E6D8FF] w-full max-w-[800px] max-h-[90vh] overflow-y-auto p-6 rounded-lg relative shadow-xl">
            {/* Close Button */}
            <button
              onClick={toggleEquipmentForm}
              className="absolute top-3 right-3 bg-[#D97A27] text-white w-8 h-8 rounded-full flex items-center justify-center text-xl hover:bg-red-600"
            >
              &times;
            </button>

            <h4 className="text-xl font-semibold mb-4 text-[#D97A27]">Additional Equipment</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {equipmentList.map((equipment, index) => (
                <div key={index} className="flex items-center">
                  <input
                    type="checkbox"
                    id={equipment}
                    checked={selectedEquipment.includes(equipment)}
                    onChange={() => handleEquipmentChange(equipment)}
                    className="mr-2"
                  />
                  <label htmlFor={equipment} className="text-black">{equipment}</label>
                </div>
              ))}
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={toggleEquipmentForm}
                className="px-4 py-2 bg-[#D77622] text-white rounded-md hover:bg-[#b5621d] transition"
              >
                Add Equipment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EquipmentComponent;
