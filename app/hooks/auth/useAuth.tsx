import { authServices } from "@/services/auth/authServices"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios" 

export const useLogin = () => {
    return useMutation({
        mutationKey: ["auth", "login"],
        mutationFn: async ({ email, password }: {email: string, password: string})=> {
            const user = await authServices.login({ email, password });
            return user;
        },
        onSuccess: (user) => {
            console.log("Success" + user);
        },
        onError: (error) => {
            if(error instanceof AxiosError){
                throw new Error("Error on Login");
            }else{
                throw new Error("An Error occured while logging in.");
            }
        }
    })
}