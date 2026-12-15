export type Status = 'installed' | 'owned' | 'incoming' | 'planned';
export interface Item {
  id: string; maker: string; model: string; category: string; status: Status; qty?: number;
  specs: string[]; purpose: string; software?: string; detail?: boolean; note?: string;
}

// To add hardware: copy one block, change the values, commit. Pages update automatically.
export const lab: Item[] = [
  { id: 'dynamix-42u-rack', maker: 'Dynamix', model: '42U open-frame rack', category: 'Rack', status: 'installed', qty: 1,
    specs: ['42 rack units', 'Open-frame construction', 'Adjustable mounting depth'], purpose: 'Primary equipment rack.' },

  { id: 'dell-poweredge-r730', maker: 'Dell', model: 'PowerEdge R730', category: 'Server', status: 'owned', qty: 1, detail: true,
    specs: ['2 × Intel Xeon E5-2640 v3', '96 GB RAM', 'Dell PERC H330 RAID controller', '16 × 2.5-inch drive bays', 'NVIDIA GTX 1070 Ti'],
    purpose: 'Proxmox host with GPU passthrough, used for local AI experiments.', software: 'Proxmox VE, Ollama' },
  { id: 'ibm-system-x3200-m4', maker: 'IBM', model: 'System x3200 M4', category: 'Server', status: 'owned', qty: 1,
    specs: ['40 GB RAM', 'Approximately 1.5 TB RAID-5 storage'], purpose: 'Virtual machine workloads.', software: 'Proxmox VE' },
  { id: 'ibm-system-x3300-m4', maker: 'IBM', model: 'System x3300 M4', category: 'Server', status: 'owned', qty: 1,
    specs: ['Enterprise rack server', 'PCIe expansion'], purpose: 'Hardware and operating system troubleshooting experiments.', software: 'Windows 10 (experiments)' },
  { id: 'hpe-proliant-dl360-gen9', maker: 'HPE', model: 'ProLiant DL360 Gen9', category: 'Server', status: 'owned', qty: 1,
    specs: ['1U rack server', 'Processor and memory specifications to be added when verified'], purpose: 'Virtualisation, network services and infrastructure workloads.' },
  { id: 'dual-cpu-server', maker: 'To be confirmed', model: 'Dual-processor enterprise server', category: 'Server', status: 'planned', qty: 1,
    specs: ['Dual CPU', '128 GB RAM', '10Gb SFP+ networking', 'Fibre Channel PCIe expansion'], purpose: 'Virtualisation and storage workloads.',
    note: 'Exact model and processors not yet confirmed.' },
  { id: 'hpe-dl370-dl380-class', maker: 'HPE', model: 'DL370/DL380-class server', category: 'Server', status: 'planned',
    specs: ['Specification to be confirmed'], purpose: 'Additional enterprise server capacity.' },

  { id: 'hpe-3par', maker: 'HPE', model: '3PAR', category: 'Storage', status: 'planned', qty: 1, detail: true,
    specs: ['Enterprise SAN / shared storage', 'Fibre Channel connectivity'], purpose: 'Shared storage experiments and possible Proxmox storage integration.',
    note: 'Exact model and controller configuration to be confirmed.' },
  { id: 'ssd-1tb', maker: 'Generic', model: '1 TB SSD', category: 'Storage', status: 'owned', qty: 1, specs: ['1 TB'], purpose: 'General lab storage.' },
  { id: 'ssd-480gb', maker: 'Generic', model: '480 GB SSD', category: 'Storage', status: 'owned', qty: 2, specs: ['480 GB each'], purpose: 'General lab storage.' },
  { id: 'ssd-array-6tb', maker: 'To be confirmed', model: 'Approx. 6 TB SSD array', category: 'Storage', status: 'planned', specs: ['Approximately 6 TB'], purpose: 'Additional fast storage.' },

  { id: 'arista-dcs-7050tx-72q-r', maker: 'Arista', model: 'DCS-7050TX-72Q-R', category: 'Switch', status: 'owned', qty: 1, detail: true,
    specs: ['72 × 10GbE RJ45', '6 × 40GbE QSFP+', 'High-density data-centre switching'], purpose: 'High-speed server connectivity and the core of the 10GbE/40GbE lab network.' },
  { id: 'juniper-ex3200', maker: 'Juniper', model: 'EX3200', category: 'Switch', status: 'owned', qty: 1,
    specs: ['Enterprise Ethernet switch'], purpose: 'VLAN and Layer 2 experiments, and practice with Juniper command-line networking.', software: 'Junos' },
  { id: 'ubiquiti-edgeswitch-500w', maker: 'Ubiquiti', model: 'EdgeSwitch 500W', category: 'Switch', status: 'owned', qty: 1,
    specs: ['Managed Ethernet switch', '500W PoE budget class'], purpose: 'Network connectivity and PoE devices.' },
  { id: 'cisco-switch', maker: 'Cisco', model: 'Enterprise Ethernet switch', category: 'Switch', status: 'owned', qty: 1,
    specs: ['Exact model and port configuration to be confirmed'], purpose: 'Switching and VLAN experiments.' },
  { id: 'mikrotik-switches', maker: 'MikroTik', model: 'Switches', category: 'Switch', status: 'owned', qty: 2,
    specs: ['Exact models to be confirmed'], purpose: 'Additional switching infrastructure.' },

  { id: 'palo-alto-pa-440', maker: 'Palo Alto Networks', model: 'PA-440', category: 'Firewall', status: 'owned', qty: 1, detail: true,
    specs: ['Next-generation firewall', 'PAN-OS 10.2.7-h8 (previously recorded)'], purpose: 'Security policy experiments, network segmentation and Virtual Wire learning.', software: 'PAN-OS' },
  { id: 'mikrotik-rb5009', maker: 'MikroTik', model: 'RB5009', category: 'Router', status: 'owned', qty: 2,
    specs: ['Gigabit and 2.5GbE interfaces', '10Gb SFP+', 'RouterOS 7.25.1 (recorded)'], purpose: 'Named RileyNet-RTR-1 and RileyNet-RTR-2 for router redundancy, VRRP and routing experiments.', software: 'RouterOS' },
  { id: 'mikrotik-rb450gx4', maker: 'MikroTik', model: 'RB450Gx4', category: 'Router', status: 'owned', qty: 1, specs: ['RouterBOARD platform'], purpose: 'RouterOS networking experiments.', software: 'RouterOS' },
  { id: 'mikrotik-rb2011', maker: 'MikroTik', model: 'RB2011', category: 'Router', status: 'owned', qty: 1, specs: ['Multi-interface routing platform'], purpose: 'Network configuration and routing experiments.', software: 'RouterOS' },
  { id: 'mikrotik-hex', maker: 'MikroTik', model: 'hEX', category: 'Router', status: 'owned', qty: 2, specs: ['Compact wired router'], purpose: 'Network testing and edge-router experiments.', software: 'RouterOS' },
  { id: 'mikrotik-hap-ac2', maker: 'MikroTik', model: 'hAP ac²', category: 'Router', status: 'owned', qty: 3, specs: ['Dual-band wireless router'], purpose: 'Wireless and routing experiments.', software: 'RouterOS' },
  { id: 'grandstream-gwn7062e', maker: 'Grandstream', model: 'GWN7062E', category: 'Router', status: 'owned', qty: 1,
    specs: ['Wi-Fi 6 router', 'Cloud-managed through GDMS'], purpose: 'Router testing, remote provisioning and management practice.', software: 'Grandstream GDMS' },

  { id: 'ubiquiti-powerbeam-5ac', maker: 'Ubiquiti', model: 'PowerBeam 5AC', category: 'Wireless', status: 'owned', qty: 1, specs: ['5 GHz point-to-point'], purpose: 'Wireless link between network locations.' },
  { id: 'ubiquiti-litebeam-5ac', maker: 'Ubiquiti', model: 'LiteBeam 5AC', category: 'Wireless', status: 'owned', qty: 1, specs: ['5 GHz wireless bridge'], purpose: 'Part of the shed-to-main-network connection.' },
  { id: 'cisco-aironet-1815i', maker: 'Cisco', model: 'Aironet 1815i', category: 'Wireless', status: 'owned', qty: 1, specs: ['Enterprise wireless access point'], purpose: 'Wireless networking experiments.' },

  { id: 'flexoptix-flexbox', maker: 'FLEXOPTIX', model: 'FLEXBOX', category: 'Optics', status: 'incoming', qty: 1, specs: ['Optical transceiver programming device'], purpose: 'Configuring compatible optical transceivers.' },
  { id: 'sfp-plus-10g-lr', maker: 'FLEXOPTIX', model: '10G SFP+ LR transceivers', category: 'Optics', status: 'incoming', qty: 10, specs: ['10 Gigabit Ethernet', 'Long-reach single-mode'], purpose: 'Fibre uplinks and switch/server connectivity.' },
  { id: 'sfp-plus-10g-copper', maker: 'FLEXOPTIX', model: '10G copper SFP+ transceivers', category: 'Optics', status: 'incoming', qty: 10, specs: ['10 Gigabit Ethernet', 'RJ45'], purpose: 'Connecting SFP+ ports to copper Ethernet devices.' },

  { id: 'nvidia-gtx-1070-ti', maker: 'NVIDIA', model: 'GTX 1070 Ti', category: 'GPU', status: 'installed', qty: 1, specs: ['Installed in the Dell R730'], purpose: 'GPU passthrough and local AI workloads.', software: 'Proxmox VE, Ollama' },
  { id: 'nvidia-gtx-1060-3gb', maker: 'NVIDIA', model: 'GTX 1060 3GB', category: 'GPU', status: 'owned', qty: 1, specs: ['3 GB'], purpose: 'Additional GPU hardware for the Proxmox environment.' },
  { id: 'nvidia-gtx-970', maker: 'NVIDIA', model: 'GTX 970', category: 'GPU', status: 'owned', qty: 1, specs: ['In a separate personal computer'], purpose: 'Personal computing. Not part of the rack.' },
  { id: 'mellanox-connectx-3', maker: 'Mellanox', model: 'ConnectX-3', category: 'Networking', status: 'planned', specs: ['High-speed NIC'], purpose: 'Planned cluster expansion, with 100GbE as a possible future project.' },
];

export const categories = [...new Set(lab.map((i) => i.category))];
export const statusLabel: Record<Status, string> = { installed: 'Installed', owned: 'Owned', incoming: 'Incoming', planned: 'Planned' };

export const software = [
  ['Proxmox VE', 'Server virtualisation'], ['VyOS', 'Routing'], ['MikroTik RouterOS', 'Routing and switching'],
  ['Linux', 'Server administration'], ['Ollama', 'Local AI inference'], ['NetBird', 'Secure remote infrastructure access'],
  ['Netdata', 'Infrastructure monitoring'], ['Cloudflare', 'DNS and website infrastructure'], ['Grandstream GDMS', 'Router management'],
];
