export const authServices = {
    login: async ({ email, password }: {email: string, password: string}) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve: ({
                    email: email,
                    password: password
                })
            }, 1000);
        })
    }
}