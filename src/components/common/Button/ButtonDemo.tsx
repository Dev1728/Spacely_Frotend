import React from "react";
import { Button } from ".";
import { FiPlus, FiArrowRight, FiDownload, FiCheck } from "react-icons/fi";

export const ButtonDemo = () => {
  return (
    <div className="space-y-8 p-6">
      <div className="space-y-2">
        <h2 className="text-lg font-inter-semibold">Button Variants</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="ghost">Ghost Button</Button>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-lg font-inter-semibold">Button Sizes</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-lg font-inter-semibold">Buttons with Icons</h2>
        <div className="flex flex-wrap gap-4">
          <Button icon={<FiPlus />}>Add Item</Button>
          <Button icon={<FiArrowRight />} iconPosition="right">
            Continue
          </Button>
          <Button variant="outline" icon={<FiDownload />}>
            Download
          </Button>
          <Button variant="ghost" icon={<FiCheck />}>
            Confirm
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-lg font-inter-semibold">Icon Only Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <Button icon={<FiPlus />} aria-label="Add item" />
          <Button
            variant="secondary"
            icon={<FiDownload />}
            aria-label="Download"
          />
          <Button variant="outline" icon={<FiCheck />} aria-label="Confirm" />
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-lg font-inter-semibold">Full Width Button</h2>
        <Button fullWidth>Full Width Button</Button>
      </div>

      <div className="space-y-2">
        <h2 className="text-lg font-inter-semibold">
          Loading & Disabled States
        </h2>
        <div className="flex flex-wrap gap-4">
          <Button isLoading>Loading</Button>
          <Button disabled>Disabled</Button>
          <Button variant="outline" isLoading>
            Loading
          </Button>
          <Button variant="outline" disabled>
            Disabled
          </Button>
        </div>
      </div>
    </div>
  );
};
