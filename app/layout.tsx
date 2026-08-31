import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata={title:"Hanif Shaikh — Frontend Developer Portfolio",description:"Frontend developer with 4.6 years of experience building healthcare Angular applications and enterprise WordPress platforms.",openGraph:{title:"Hanif Shaikh — Frontend Developer Portfolio",description:"Frontend developer specializing in Angular, TypeScript, and WordPress.",images:["/og.png"]},twitter:{card:"summary_large_image",title:"Hanif Shaikh — Frontend Developer",description:"Angular · TypeScript · WordPress",images:["/og.png"]},icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>}
