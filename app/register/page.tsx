"use client";

import { useActionState } from "react";
import { registerUser } from "../actions/users";
import PageHeader from "../components/PageHeader";
import FormField from "../components/FormField";
import Button from "../components/Button";

const RegisterPage = () => {
  const initialState = {
    errors: {
      username: undefined,
      name: undefined,
      password: undefined,
      passwordConfirm: undefined,
    },
    values: { username: "", name: "", password: "", passwordConfirm: "" },
  };

  const [state, formAction] = useActionState(registerUser, initialState);

  return (
    <div>
      <PageHeader title="Register" />
      <form action={formAction} className="space-y-4">
        <FormField
          label="Username"
          name="username"
          required
          defaultValue={state.values.username}
          errorMessage={state.errors.username}
          dataTestId="username-error"
        />
        <FormField
          label="Name"
          name="name"
          required
          defaultValue={state.values.name}
          errorMessage={state.errors.name}
          dataTestId="name-error"
        />
        <FormField
          label="Password"
          name="password"
          type="password"
          required
          defaultValue={state.values.password}
          errorMessage={state.errors.password}
          dataTestId="password-error"
        />
        <FormField
          label="Confirm Password"
          name="passwordConfirm"
          type="password"
          required
          defaultValue={state.values.passwordConfirm}
          errorMessage={state.errors.passwordConfirm}
          dataTestId="passwordConfirm-error"
        />
        <Button label="Register" />
      </form>
    </div>
  );
};

export default RegisterPage;
