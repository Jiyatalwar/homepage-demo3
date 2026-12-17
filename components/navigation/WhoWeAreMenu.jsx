import MegaMenu from './MegaMenu';

const columns = [
  { title: 'Who We Are', items: [
    { label: 'About Us', href: '/about-us' },
    { label: 'Leadership', href: '/about-us#leadership' },
    { label: 'Awards', href: '/awards' },
    { label: 'Accreditations', href: '/accreditations' },
    { label: 'Partners', href: '/partners' },
    { label: 'Business Resiliency', href: '/business-resiliency' },
    { label: 'CSR', href: '/csr' },
    { label: 'Customer Experience', href: '/customer-experience' },
  ]},
];

export default function WhoWeAreMenu({ mobile = false }) {
  return <MegaMenu columns={columns} mobile={mobile} />;
}
