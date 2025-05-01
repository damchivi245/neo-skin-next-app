import { Interactive } from "@/components/Hero/Interactive";
import { ModelType } from "@/constant/data";

const InteractivePreview = ({
  selectedModel,
  selectedBack,
}: {
  selectedModel: ModelType;
  selectedBack: string;
}) => {
  return (
    <Interactive
      selectedModel={selectedModel}
      backPhoneTextureURL={selectedBack}
    />
  );
};

export default InteractivePreview;
