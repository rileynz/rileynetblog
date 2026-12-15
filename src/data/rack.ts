// Pins on the rack photo. x and y are percentages of the image (0-100).
// To move or add a pin, change these numbers. Only label what you are sure of.
export const rackAlt =
  'Dynamix 42U open-frame rack holding two MikroTik Cloud Router Switches, a Palo Alto PA-440 firewall, a Ubiquiti EdgeSwitch, an Arista switch and a rack server.';

export const rackPins = [
  { label: 'MikroTik Cloud Router Switch', x: 80, y: 9.6, href: '/lab/#mikrotik-switches' },
  { label: 'MikroTik Cloud Router Switch', x: 80, y: 14.6, href: '/lab/#mikrotik-switches' },
  { label: 'Palo Alto PA-440', x: 68, y: 18.6, href: '/lab/palo-alto-pa-440/' },
  { label: 'Ubiquiti EdgeSwitch 500W', x: 69, y: 27.4, href: '/lab/#ubiquiti-edgeswitch-500w' },
  { label: 'Arista DCS-7050TX-72Q-R', x: 76, y: 33.5, href: '/lab/arista-dcs-7050tx-72q-r/' },
  { label: 'Dell PowerEdge R730', x: 55, y: 93.7, href: '/lab/dell-poweredge-r730/' },
];
