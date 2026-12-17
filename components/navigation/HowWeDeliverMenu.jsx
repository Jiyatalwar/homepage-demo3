import MegaMenu from './MegaMenu';

const columns = [
  { title: 'Services', items: [
    { label: 'Professional Services', href: '/services?service=professional-services&active=0' },
    { label: 'Managed Services', href: '/services?service=managed-service&active=1' },
    { label: 'Strategic Technology Staffing', href: '/services?service=strategic-technology-staffing&active=2' },
    { label: 'Support Services', href: '/services?service=support-services&active=3' },
    { label: 'Assessments', href: '/services?service=assessments&active=4' },
    { label: 'Training Services', href: '/services?service=training-services&active=5' },
    { label: 'Cloud Consulting Services', href: '/services?service=cloud-consulting-services&active=6' },
    { label: 'Security Services', href: '/services?service=security-services&active=7' },
    { label: 'All services →', href: '/services' },
  ]},
  { title: 'Managed operations', items: [
    { label: 'Managed SOC Services', href: '/service/offering/managed-soc-services' },
    { label: 'Managed NOC Services', href: '/service/offering/managed-noc-services' },
    { label: 'Managed IT Services', href: '/service/offering/managed-it-services' },
    { label: 'Infrastructure & Cloud Managed Services', href: '/service/offering/managed-services-for-infrastructure-and-cloud' },
    { label: 'Managed Cloud Calling', href: '/service/offering/managed-cloud-calling-services' },
    { label: '24×7 Support', href: '/service/offering/24x7-support' },
    { label: 'Enhanced Maintenance Support', href: '/service/offering/enhanced-maintenance-support' },
  ]},
  { title: 'Financing', items: [
    { label: 'Device as a Service', href: '/finance/device-as-a-service-daas' },
    { label: 'Storage as a Service', href: '/finance/storage-as-a-service-staas' },
    { label: 'Network as a Service', href: '/finance/network-as-a-service-naas' },
    { label: 'Infrastructure as a Service', href: '/finance/infrastructure-as-a-service-iaas' },
    { label: 'Technology Financing', href: '/finance/technology-financing' },
    { label: 'Customized Payment Programs', href: '/finance/customized-payment-programs' },
    { label: 'Financing →', href: '/financing' },
  ]},
];

export default function HowWeDeliverMenu({ mobile = false }) {
  return <MegaMenu columns={columns} mobile={mobile} />;
}
