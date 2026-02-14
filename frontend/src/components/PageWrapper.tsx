import type { ReactNode } from "react";

interface PageWrapperProps{
    title: string;
    children: ReactNode;
}

const PageWrapper = ({title, children} : PageWrapperProps) =>{
    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-semibold mb-6">{title}</h2>
            {children}
        </div>
    );
};

export default PageWrapper;