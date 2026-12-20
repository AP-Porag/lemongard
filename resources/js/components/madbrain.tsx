import { usePage } from '@inertiajs/react';

export default function FooterCredit({ text = 'MB Studio' }) {
    const { url } = usePage();

    // Check if the current page is the homepage ('/' or '')
    const isHomepage = url === '/' || url === '';

    // Dynamically set rel attribute based on route
    const relAttribute = isHomepage ? 'noopener' : 'nofollow noopener';

    return (
        <p className="footer-credit">
            Technology & Development Partner:{' '}
            <a
                href="https://madbrain.dev"
                target="_blank"
                className="text-[#D38B00]"
                rel={relAttribute}
            >
                {text}
            </a>
        </p>
    );
}
