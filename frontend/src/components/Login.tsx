import { Link, useNavigate } from "react-router-dom"
import Button from "./shared/Button"
import Card from "./shared/Card"
import Input from "./shared/Input"
import Form, { FormDataType } from "./shared/Form"
import HttpInterceptor from "../lib/HttpInterceptor"
import CatchError from "../lib/CatchError"

const Login = () => {
  const navigate = useNavigate()
  const login = async (values: FormDataType) => {
    try {
      const {data} = await HttpInterceptor.post("/auth/login", values)
      console.log(data)
      navigate("/app")
    } catch (err: unknown) {
      CatchError(err, "bottom-center")
    }
  }

  return (
    <div className="bg-gray-100 flex items-center justify-center h-screen">
      <div className="w-6/12 animate__animated animate__fadeIn">
        <Card noPadding> 
          <div className="grid grid-cols-2 ">
            <div className="p-8 space-y-6">
              <div>
                <h1 className="text-xl font-bold text-black">SIGN IN</h1>
                <p className="text-gray-500">Start your first chat now </p>
              </div>
              <Form className="space-y-6" onValue={login}>
                 
                <Input
                  name="email"   
                  placeholder="email@email.com"
                />

                <Input
                  name="password"
                  placeholder="Password"
                  type="password"
                />
                

                <Button type="secondary" icon="arrow-right-up-line">Sign In</Button>
              </Form>
              <div className="flex gap-2">
                <p>Dont't have an account ?</p>
                <Link to="/signup" className="text-indigo-500 font-medium hover:underline">Sign Up</Link>
              </div>
            </div>
            <div className="overflow-hidden h-[500px] bg-linear-to-t from-sky-500 to-indigo-500 flex items-center justify-center rounded-r-xl">
              <img src="/images/login.svg" alt="auth" className="w-[70%] animate__animated animate__slideInUp animate__faster"/>
            </div>
          
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Login