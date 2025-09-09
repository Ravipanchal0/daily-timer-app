import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  type ComponentPropsWithoutRef,
} from "react";

export type FormHandle = {
  clear: () => void;
};

type FormProps = {
  onSave: (data: unknown) => void;
} & ComponentPropsWithoutRef<"form">;

const Form = forwardRef<FormHandle, FormProps>(
  ({ onSave, children, ...props }, ref) => {
    const formRef = useRef<HTMLFormElement>(null);

    useImperativeHandle(ref, () => {
      return {
        clear() {
          formRef.current?.reset();
        },
      };
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());
      onSave(data);
    };
    return (
      <form onSubmit={handleSubmit} {...props} ref={formRef}>
        {children}
      </form>
    );
  }
);

export default Form;
