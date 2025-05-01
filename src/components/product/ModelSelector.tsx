import { ModelType } from "@/constant/data";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";

const ModelSelector = ({
  selectedModel,
  setSelectedModel,
}: {
  selectedModel: ModelType;
  setSelectedModel: (value: ModelType) => void;
}) => {
  return (
    <FormControl fullWidth>
      <InputLabel id="model-select-label">Type</InputLabel>
      <Select
        labelId="model-select-label"
        value={selectedModel}
        label="Select type"
        onChange={(e: SelectChangeEvent) =>
          setSelectedModel(e.target.value as ModelType)
        }
      >
        <MenuItem value="iPhone">📱 iPhone</MenuItem>
        <MenuItem value="Macbook">💻 MacBook</MenuItem>
      </Select>
    </FormControl>
  );
};

export default ModelSelector;
