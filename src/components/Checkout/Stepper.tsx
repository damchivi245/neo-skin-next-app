/* eslint-disable @typescript-eslint/no-unused-expressions */
"use client";

import {
  useState,
  useRef,
  useLayoutEffect,
  HTMLAttributes,
  ReactNode,
} from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

interface StepperProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  initialStep: number;
  onStepChange: (step: number) => void;
  onFinalStepCompleted: () => void;
  backButtonText?: string;
  nextButtonText?: string;
}

export default function Stepper({
  children,
  initialStep = 1,
  onStepChange = () => {},
  onFinalStepCompleted = () => {},
  ...rest
}: StepperProps) {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [direction, setDirection] = useState(0);

  const stepsArray = Array.isArray(children) ? children : [children];
  const totalSteps = stepsArray.length;
  const isCompleted = currentStep > totalSteps;

  const updateStep = (newStep: number) => {
    setCurrentStep(newStep);
    newStep > totalSteps ? onFinalStepCompleted() : onStepChange(newStep);
  };

  return (
    <div {...rest}>
      {/* Step Indicators */}
      <div className="flex justify-center gap-4 mb-6">
        {stepsArray.map((_, idx) => (
          <StepCircle
            key={idx}
            step={idx + 1}
            currentStep={currentStep}
            onClick={(clicked) => {
              setDirection(clicked > currentStep ? 1 : -1);
              updateStep(clicked);
            }}
          />
        ))}
      </div>

      {/* Step Content */}
      <ContentWrapper
        isCompleted={isCompleted}
        currentStep={currentStep}
        direction={direction}
      >
        {stepsArray[currentStep - 1]}
      </ContentWrapper>

      {/* Footer */}
      {!isCompleted && (
        <div className="flex justify-between mt-8">
          <button
            onClick={() => {
              if (currentStep > 1) {
                setDirection(-1);
                updateStep(currentStep - 1);
              }
            }}
            disabled={currentStep === 1}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 disabled:opacity-50"
          >
            Back
          </button>

          <button
            onClick={() => {
              setDirection(1);
              updateStep(
                currentStep === totalSteps ? totalSteps + 1 : currentStep + 1
              );
            }}
            className="px-6 py-2 text-white rounded bg-emerald-500 hover:bg-emerald-600"
          >
            {currentStep === totalSteps ? "Finish" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}

function StepCircle({
  step,
  currentStep,
  onClick,
}: {
  step: number;
  currentStep: number;
  onClick: (step: number) => void;
}) {
  const isActive = currentStep === step;
  const isCompleted = currentStep > step;

  return (
    <div
      onClick={() => onClick(step)}
      className={`w-8 h-8 flex items-center justify-center rounded-full cursor-pointer
        ${
          isActive
            ? "bg-emerald-500 text-white"
            : isCompleted
            ? "bg-emerald-300 text-white"
            : "bg-gray-300 text-black"
        }
      `}
    >
      {isCompleted ? "✓" : step}
    </div>
  );
}

function ContentWrapper({
  isCompleted,
  currentStep,
  direction,
  children,
}: {
  isCompleted: boolean;
  currentStep: number;
  direction: number;
  children: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      setHeight(el.offsetHeight);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [children]);

  return (
    <motion.div
      animate={{ height: isCompleted ? 0 : height }}
      transition={{ type: "spring", duration: 0.4 }}
      style={{ overflow: "hidden", position: "relative" }}
    >
      <AnimatePresence mode="sync" custom={direction}>
        {!isCompleted && (
          <motion.div
            key={currentStep}
            custom={direction}
            initial="enter"
            animate="center"
            exit="exit"
            variants={slideVariants}
            transition={{ duration: 0.4 }}
            ref={containerRef}
            className="absolute top-0 left-0 right-0"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const slideVariants: Variants = {
  enter: (dir: number) => ({
    x: dir >= 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: "0%",
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir >= 0 ? "-50%" : "50%",
    opacity: 0,
  }),
};
