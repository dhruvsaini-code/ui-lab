import React from 'react';

export interface LoginFormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  onSubmitSuccess?: (data: { email: string }) => void;
  loading?: boolean;
}
