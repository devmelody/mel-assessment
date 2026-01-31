"use client";

import { Dispatch, SetStateAction, useRef } from "react";
import Button from "@/app/Components/Button";
import { TStepProps } from "@/app/types/hostSteps";
import { ArrowRight, Camera, Upload } from "lucide-react";
import { IBecomeHostPayload } from "@/app/types/payload";
import Image from "next/image";

const photoTips = [
  "Use natural light whenever possible",
  "Show all rooms and key features",
  "Make sure photos are in focus and well-lit",
  "Highlight unique features that make your place special",
];

const Step4 = ({
  formInputs,
  setFormInputs,
  gotoNext,
}: TStepProps & {
  setFormInputs: Dispatch<SetStateAction<IBecomeHostPayload>>;
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // handle new files
  const handleFiles = (files: FileList | File[]) => {
    const newFiles = Array.from(files).map((file) => URL.createObjectURL(file));
    setFormInputs((prev) => ({
      ...prev,
      photos: [...(prev.photos || []), ...newFiles],
    }));
  };

  // drag and drop
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
  };
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) =>
    e.preventDefault();

  // button upload
  const handleButtonClick = () => fileInputRef.current?.click();
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) handleFiles(e.target.files);
  };

  // remove individual photo
  const removePhoto = (idx: number) => {
    setFormInputs((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== idx),
    }));
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        className="h-100 border border-border-text border-dashed rounded-lg flex flex-col gap-2 items-center justify-center p-4"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <div className="bg-surface-light text-surface-dark p-6 rounded-full text-center">
          <Upload size={32} />
        </div>
        <p className="text-text">Drag your photos here</p>
        <p className="text-text-light text-sm">Choose at least 5 photos</p>
        <Button onClick={handleButtonClick}>Upload from your device</Button>
        <input
          title="upload"
          type="file"
          multiple
          accept="image/*"
          ref={fileInputRef}
          className="hidden"
          onChange={handleInputChange}
        />
      </div>

      {formInputs.photos && formInputs.photos?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {formInputs.photos.map((photo, idx) => (
            <div
              key={idx}
              className="relative w-24 h-24 border rounded overflow-hidden"
            >
              <Image
                src={photo}
                alt={`photo-${idx}`}
                className="w-full h-full object-cover"
                height={500}
                width={500}
              />
              <button
                type="button"
                className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                onClick={() => removePhoto(idx)}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <Button
        className="mt-2 gap-2"
        disabled={formInputs.photos?.length < 5}
        onClick={gotoNext}
      >
        Next <ArrowRight size={18} />
      </Button>
      {formInputs.photos?.length < 5 && (
        <p className="text-red-500 text-sm">Please upload at least 5 photos</p>
      )}

      <div className="bg-surface-info text-info-light p-6 rounded-lg flex gap-2">
        <Camera />
        <div className="flex flex-col">
          <p className="text-info-dark font-medium">Photo tips:</p>
          <div className="flex flex-col gap-1">
            {photoTips.map((el, key) => {
              return (
                <p key={key} className="text-inherit">
                  {el}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step4;
