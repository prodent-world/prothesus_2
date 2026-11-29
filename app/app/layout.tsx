import { Metadata } from 'next';
import Layout from '../../layout/layout';

interface AppLayoutProps {
    children: React.ReactNode;
}

export const metadata: Metadata = {
    title: 'Prothesus',
    description: 'Prothesus',
    robots: { index: false, follow: false },
    viewport: { initialScale: 1, width: 'device-width' },
    // openGraph: {
    //     type: 'website',
    //     title: 'PrimeReact SAKAI-REACT',
    //     url: 'https://sakai.primereact.org/',
    //     description: 'The ultimate collection of design-agnostic, flexible and accessible React UI Components.',
    //     images: ['https://www.primefaces.org/static/social/sakai-react.png'],
    //     ttl: 604800
    // },
    icons: {
        icon: '/layout/images/tooth.png'
    }
};

export default function AppLayout({ children }: AppLayoutProps) {
    return <Layout>{children}</Layout>;
}
