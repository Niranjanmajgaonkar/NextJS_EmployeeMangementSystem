import { Outfit } from 'next/font/google';
import './globals.css';



import { SidebarProvider } from '@/context/SidebarContext';
import { ThemeProvider } from '@/context/ThemeContext';

const outfit = Outfit({
  subsets: ["latin"],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


 return (
    <html lang="en">
            <head>
        <script
          src="https://unpkg.com/nextjs-toast-notify@1.47.0/dist/nextjs-toast-notify.js"
          defer
        ></script>
      </head>
      <body className={`${outfit.className} dark:bg-gray-900`}>
        <ThemeProvider>
          <SidebarProvider>{children}</SidebarProvider>


        </ThemeProvider>
      </body>
    </html>
  );
}
