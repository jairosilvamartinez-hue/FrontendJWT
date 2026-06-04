import { useMutation } from '@tanstack/react-query'
import { loginApi } from '../services/AuthService'

export function useLogin() {
  return useMutation({
    mutationFn: loginApi,
  })
}