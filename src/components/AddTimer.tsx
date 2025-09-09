import { useRef } from "react";
import { v4 as uuidv4 } from "uuid";
import Form, { type FormHandle } from "./Form";
import Input from "./utils/Input";
import Button from "./utils/Button";
import { useTimerContext } from "../store/timer-context";

const AddTimer = () => {
  const { addTimer } = useTimerContext();
  const customFormRef = useRef<FormHandle>(null);

  const handleSave = (data: unknown) => {
    const extractedData = data as { title: string; duration: string };
    addTimer({
      id: uuidv4(),
      title: extractedData.title,
      duration: +extractedData.duration,
    });
    customFormRef.current?.clear();
  };
  return (
    <Form onSave={handleSave} ref={customFormRef} className="mb-8">
      <Input label="Title" name="title" required />
      <Input type="number" label="Duration" name="duration" required />
      <Button type="submit" className="set-btn">
        Set Timer
      </Button>
    </Form>
  );
};

export default AddTimer;
