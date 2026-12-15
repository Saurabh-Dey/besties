// claude design

// import { Link } from "react-router-dom"
// import { useEffect, useRef } from "react"
// import Button from "./shared/Button"
// import Card from "./shared/Card"
// import Input from "./shared/Input"

// const Signup = () => {
//   const lottieRef = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     // Dynamically load lottie-player web component
//     const script = document.createElement("script")
//     script.src = "https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"
//     script.async = true
//     document.head.appendChild(script)
//     return () => { document.head.removeChild(script) }
//   }, [])

//   return (
//     <div style={{
//       minHeight: "100vh",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       background: "#f0f4ff",
//       fontFamily: "'Plus Jakarta Sans', sans-serif",
//       padding: "24px",
//     }}>
//       <link
//         href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600&family=Clash+Display:wght@600;700&display=swap"
//         rel="stylesheet"
//       />

//       <style>{`
//         :root {
//           --brand: #4f46e5;
//           --brand-light: #eef2ff;
//           --brand-mid: #818cf8;
//           --text-primary: #111827;
//           --text-muted: #6b7280;
//           --border: #e5e7eb;
//           --surface: #ffffff;
//           --radius: 20px;
//         }

//         .su-wrap {
//           width: min(780px, 100%);
//           background: var(--surface);
//           border-radius: var(--radius);
//           box-shadow: 0 8px 48px rgba(79,70,229,0.10), 0 1px 3px rgba(0,0,0,0.06);
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           overflow: hidden;
//         }

//         /* ── LEFT ── */
//         .su-form-side {
//           padding: 44px 40px;
//           display: flex;
//           flex-direction: column;
//           gap: 28px;
//         }

//         .su-badge {
//           display: inline-flex;
//           align-items: center;
//           gap: 6px;
//           background: var(--brand-light);
//           color: var(--brand);
//           font-size: 11px;
//           font-weight: 600;
//           letter-spacing: 0.1em;
//           text-transform: uppercase;
//           border-radius: 100px;
//           padding: 5px 12px;
//           width: fit-content;
//         }

//         .su-heading {
//           font-family: 'Clash Display', 'Plus Jakarta Sans', sans-serif;
//           font-size: 28px;
//           font-weight: 700;
//           color: var(--text-primary);
//           line-height: 1.22;
//           margin: 10px 0 4px;
//           letter-spacing: -0.02em;
//         }

//         .su-heading span { color: var(--brand); }

//         .su-sub {
//           color: var(--text-muted);
//           font-size: 13.5px;
//           margin: 0;
//           line-height: 1.6;
//         }

//         .su-fields {
//           display: flex;
//           flex-direction: column;
//           gap: 14px;
//         }

//         /* Input override — wrap each Input in this */
//         .su-field-wrap input {
//           width: 100%;
//           box-sizing: border-box;
//           background: #fafafa !important;
//           border: 1.5px solid var(--border) !important;
//           border-radius: 12px !important;
//           padding: 13px 16px !important;
//           font-size: 14px !important;
//           color: var(--text-primary) !important;
//           font-family: 'Plus Jakarta Sans', sans-serif !important;
//           transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
//           outline: none;
//         }
//         .su-field-wrap input::placeholder { color: #9ca3af !important; }
//         .su-field-wrap input:focus {
//           background: #fff !important;
//           border-color: var(--brand) !important;
//           box-shadow: 0 0 0 4px rgba(79,70,229,0.08) !important;
//         }

//         .su-field-label {
//           font-size: 12px;
//           font-weight: 600;
//           color: #374151;
//           margin-bottom: 6px;
//           letter-spacing: 0.01em;
//         }

//         .su-submit {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           width: 100%;
//           padding: 14px;
//           background: var(--brand);
//           color: #fff;
//           border: none;
//           border-radius: 12px;
//           font-size: 14.5px;
//           font-weight: 600;
//           cursor: pointer;
//           letter-spacing: 0.01em;
//           transition: background 0.2s, transform 0.18s, box-shadow 0.2s;
//           box-shadow: 0 4px 14px rgba(79,70,229,0.28);
//           font-family: 'Plus Jakarta Sans', sans-serif;
//         }
//         .su-submit:hover {
//           background: #4338ca;
//           transform: translateY(-1px);
//           box-shadow: 0 8px 24px rgba(79,70,229,0.36);
//         }
//         .su-submit:active { transform: translateY(0); }

//         .su-signin-row {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           font-size: 13.5px;
//         }
//         .su-signin-row p { margin: 0; color: var(--text-muted); }
//         .su-signin-link {
//           color: var(--brand);
//           font-weight: 600;
//           text-decoration: none;
//           transition: color 0.15s;
//         }
//         .su-signin-link:hover { color: #4338ca; text-decoration: underline; }

//         /* ── RIGHT ── */
//         .su-visual-side {
//           background: linear-gradient(145deg, #4f46e5 0%, #6366f1 50%, #818cf8 100%);
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           padding: 40px 32px;
//           gap: 24px;
//           position: relative;
//           overflow: hidden;
//         }

//         /* Subtle grid texture */
//         .su-visual-side::before {
//           content: '';
//           position: absolute;
//           inset: 0;
//           background-image:
//             linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px);
//           background-size: 28px 28px;
//         }

//         /* Glow orb */
//         .su-visual-side::after {
//           content: '';
//           position: absolute;
//           bottom: -60px; right: -60px;
//           width: 240px; height: 240px;
//           border-radius: 50%;
//           background: radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%);
//         }

//         .su-lottie-container {
//           position: relative;
//           z-index: 1;
//           width: 100%;
//           max-width: 280px;
//         }

//         .su-visual-text {
//           position: relative;
//           z-index: 1;
//           text-align: center;
//         }
//         .su-visual-text h2 {
//           font-family: 'Clash Display', 'Plus Jakarta Sans', sans-serif;
//           font-size: 20px;
//           font-weight: 700;
//           color: #fff;
//           margin: 0 0 8px;
//           letter-spacing: -0.02em;
//         }
//         .su-visual-text p {
//           font-size: 13px;
//           color: rgba(255,255,255,0.7);
//           margin: 0;
//           line-height: 1.6;
//         }

//         .su-feature-chips {
//           position: relative;
//           z-index: 1;
//           display: flex;
//           flex-direction: column;
//           gap: 8px;
//           width: 100%;
//           max-width: 240px;
//         }
//         .su-chip {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           background: rgba(255,255,255,0.12);
//           border: 1px solid rgba(255,255,255,0.18);
//           border-radius: 10px;
//           padding: 9px 14px;
//           font-size: 12.5px;
//           color: #fff;
//           font-weight: 500;
//           backdrop-filter: blur(8px);
//         }
//         .su-chip-icon {
//           width: 26px; height: 26px;
//           border-radius: 7px;
//           background: rgba(255,255,255,0.2);
//           display: flex; align-items: center; justify-content: center;
//           font-size: 14px;
//           flex-shrink: 0;
//         }
//       `}</style>

//       <div className="su-wrap">

//         {/* ── LEFT: Form ── */}
//         <div className="su-form-side">
//           <div>
//             <div className="su-badge">
//               <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
//                 <circle cx="4" cy="4" r="4" fill="#4f46e5"/>
//               </svg>
//               New account
//             </div>
//             <h1 className="su-heading">
//               Join & start<br/><span>chatting today</span>
//             </h1>
//             <p className="su-sub">Create your free account in seconds.</p>
//           </div>

//           <div className="su-fields">
//             <div>
//               <div className="su-field-label">Full Name</div>
//               <div className="su-field-wrap">
//                 <Input name="fullname" placeholder="John Doe" />
//               </div>
//             </div>

//             <div>
//               <div className="su-field-label">Email Address</div>
//               <div className="su-field-wrap">
//                 <Input name="email" placeholder="john@example.com" />
//               </div>
//             </div>

//             <div>
//               <div className="su-field-label">Password</div>
//               <div className="su-field-wrap">
//                 <Input name="password" placeholder="Min. 8 characters" type="password" />
//               </div>
//             </div>

//             <div>
//               <div className="su-field-label">Mobile Number</div>
//               <div className="su-field-wrap">
//                 <Input name="mobile" placeholder="91 23456789" />
//               </div>
//             </div>

//             <Button type="secondary" icon="arrow-right-up-line">
//               Create Account
//             </Button>
//           </div>

//           <div className="su-signin-row">
//             <p>Already have an account?</p>
//             <Link to="/login" className="su-signin-link">Sign in →</Link>
//           </div>
//         </div>

//         {/* ── RIGHT: Lottie visual ── */}
//         <div className="su-visual-side">
//           <div className="su-lottie-container" ref={lottieRef}>
//             {/* @ts-ignore */}
//             <lottie-player
//               src="https://lottie.host/4db68bbd-cc1a-4e1e-a974-2c26dc9f9d28/rzFfyxGcFZ.json"
//               background="transparent"
//               speed="1"
//               loop
//               autoplay
//               style={{ width: "100%", height: "100%" }}
//             />
//           </div>

//           <div className="su-visual-text">
//             <h2>Your space to connect</h2>
//             <p>Secure, fast and private messaging<br/>built for everyone.</p>
//           </div>

//           <div className="su-feature-chips">
//             <div className="su-chip">
//               <div className="su-chip-icon">🔒</div>
//               End-to-end encrypted
//             </div>
//             <div className="su-chip">
//               <div className="su-chip-icon">⚡</div>
//               Real-time messaging
//             </div>
//             <div className="su-chip">
//               <div className="su-chip-icon">🌐</div>
//               Available everywhere
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   )
// }

// export default Signup

// codingott design

import { Link } from "react-router-dom"
import Button from "./shared/Button"
import Card from "./shared/Card"
import Input from "./shared/Input"
import Form, { FormDataType } from "./shared/Form"
import HttpInterceptor from "../lib/HttpInterceptor"


const Signup = () => {

  const signup = async (values: FormDataType) => {
    try {
      console.log('try executed')
      const { data } = await HttpInterceptor.post("/auth/signup", values)
      console.log(data)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="bg-gray-100 flex items-center justify-center h-screen">
      <div className="w-6/12 animate__animated animate__fadeIn">
        <Card noPadding>
          <div className="grid grid-cols-2 ">
            <div className="p-8 space-y-6">
              <div>
                <h1 className="text-xl font-bold text-black">SIGN UP</h1>
                <p className="text-gray-500">Start your first chat now </p>
              </div>
              <Form className="space-y-6" onValue={signup}>
                <Input
                  name="fullname"
                  placeholder="Full name"
                />

                <Input
                  name="email"
                  placeholder="email@email.com"
                />

                <Input
                  name="password"
                  placeholder="Password"
                  type="password"
                />

                <Input
                  name="mobile"
                  placeholder="9123456789"
                />

                <Button type="secondary" icon="arrow-right-up-line">Sign up</Button>
              </Form>
              <div className="flex gap-2">
                <p>Already have an account ?</p>
                <Link to="/login" className="text-indigo-500 font-medium hover:underline">Sign In</Link>
              </div>
            </div>
            <div className="overflow-hidden h-[500px] bg-linear-to-t from-sky-500 to-indigo-500 flex items-center justify-center rounded-r-xl">
              <img src="/images/auth.svg" alt="auth" className="w-full animate__animated animate__slideInUp animate__faster" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Signup



