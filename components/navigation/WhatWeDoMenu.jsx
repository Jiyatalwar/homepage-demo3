import MegaMenu from './MegaMenu';

const columns = [
  { title: 'Solutions', items: [
    { label: 'Smart Infrastructure', href: '/solutions?solution=smart-infrastructure&active=0' },
    { label: 'Cyber Defense', href: '/solutions?solution=cyber-defence&active=1' },
    { label: 'Data Management', href: '/solutions?solution=data-management&active=2' },
    { label: 'Cloud Solutions', href: '/solutions?solution=cloud-solutions&active=3' },
    { label: 'Artificial Intelligence', href: '/solutions?solution=artificial-intelligence&active=4' },
    { label: 'All solutions →', href: '/solutions' },
  ]},
  { title: 'Popular solutions', items: [
    { label: 'Enterprise Wireless & Wi-Fi 7', href: '/solution/enterprise-wireless' },
    { label: 'Campus, Branch & WAN Networking', href: '/solution/enterprise-networking' },
    { label: 'Network Security & Firewall Management', href: '/solution/network-security' },
    { label: 'Endpoint Security & EDR/XDR', href: '/solution/endpoint-security' },
    { label: 'Cloud & Zero Trust Security', href: '/solution/cloud-security' },
    { label: 'Enterprise Storage', href: '/solution/enterprise-storage' },
    { label: 'Private Cloud', href: '/solution/private-cloud' },
    { label: 'Hybrid Cloud', href: '/solution/hybrid-cloud-management' },
    { label: 'Public Cloud', href: '/solution/public-cloud' },
    { label: 'FinOps', href: '/solution/finops' },
  ]},
  { title: 'Industries', items: [
    { label: 'Financial Services & E-Commerce', href: '/industry/e-commerce-financial-services-industry' },
    { label: 'IT / ITES', href: '/industry/it-ites-industry' },
    { label: 'Manufacturing', href: '/industry/manufacturing-industry' },
    { label: 'Media & Entertainment', href: '/industry/media-entertainment-industry' },
    { label: 'Oil & Gas', href: '/industry/oil-gas-industry' },
    { label: 'Service Providers', href: '/industry/service-providers-industry' },
    { label: 'All industries →', href: '/industries' },
  ]},
];

export default function WhatWeDoMenu({ mobile = false }) {
  return <MegaMenu columns={columns} mobile={mobile} />;
}
