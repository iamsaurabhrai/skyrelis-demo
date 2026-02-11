import { useAuth0 } from '@auth0/auth0-react';

export const useApiToken = () => {
  const { getAccessTokenSilently } = useAuth0();

  const getToken = async () => {
    return getAccessTokenSilently();
  };

  return { getToken };
};
