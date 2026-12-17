import MegaMenu from './MegaMenu';

const columns = [
  { title: 'Resources', items: [
    { label: 'Blogs', href: '/blogs' },
    { label: 'Case Studies', href: '/customer-success' },
    { label: 'Whitepapers', href: '/whitepapers' },
    { label: 'Press Releases', href: '/press-releases' },
  ]},
];

export default function ResourcesMenu({ mobile = false }) {
  return <MegaMenu columns={columns} mobile={mobile} />;
}
