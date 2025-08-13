
import * as React from "react"

import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp"
import {cn} from "@/lib/utils.js";
import {Card, CardContent} from "@/components/ui/card.jsx";
import {Label} from "@/components/ui/label.jsx";
import {Input} from "@/components/ui/input.jsx";
import {Button} from "@/components/ui/button.jsx";
import {useNavigate} from "react-router";

function InputOTPControlled({className, ...props}) {
    const [value, setValue] = React.useState("")
    const navigate = useNavigate()

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card className="overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form className="p-6 md:p-8">
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col items-center text-center">
                                <h1 className="text-2xl font-bold">Welcome to Flex StaffingPlus</h1>
                                <p className="text-muted-foreground text-balance">
                                    Login to your Portal Inc account
                                </p>
                            </div>
                            <div className="grid gap-3">
                                <div className="  space-y-2">
                                    <InputOTP className='flex flex-col align-middle'
                                        maxLength={6}
                                        value={value}
                                        onChange={(value) => setValue(value)}
                                    >
                                        <InputOTPGroup>
                                            <InputOTPSlot index={0}/>
                                            <InputOTPSlot index={1}/>
                                            <InputOTPSlot index={2}/>
                                            <InputOTPSlot index={3}/>
                                            <InputOTPSlot index={4}/>
                                            <InputOTPSlot index={5}/>
                                        </InputOTPGroup>
                                    </InputOTP>
                                    <div className="text-left text-sm">
                                        {value === "" ? (
                                            <>Enter your one-time password.</>
                                        ) : (
                                            <>You entered: {value}</>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <Button type="submit" className="w-full"
                                    onClick={() => navigate('/')}>
                               Sign in
                            </Button>
                        </div>
                    </form>
                    <div className="bg-muted relative hidden md:block">
                        <img
                            src="/flex-black-background.png"
                            alt="Image"
                            className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                        />
                    </div>
                </CardContent>
            </Card>
        </div>

)
}


export default function OTPConfirmationPage() {
    return (
        <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-sm md:max-w-3xl">
                <InputOTPControlled/>
            </div>
        </div>)
}
