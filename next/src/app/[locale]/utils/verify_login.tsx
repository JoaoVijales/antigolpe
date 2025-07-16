import { useAuthContext } from "@/context/AuthContext";

export default async function verify_login(): Promise<boolean> {
    const { fastLogin } = useAuthContext()
    const response = await fastLogin()

    if (response?.user) {
        return true
    }
    else {
        return false
    }

}