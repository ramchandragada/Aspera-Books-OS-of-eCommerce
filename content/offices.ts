export type Office = {
  state: string;
  city: string;
  address: string;
};

export const offices: Office[] = [
  { state: "Maharashtra", city: "Pune", address: "Head office — Aspera Technologies Pvt Ltd" },
  { state: "Maharashtra", city: "Mumbai", address: "Andheri East" },
  { state: "Karnataka", city: "Bengaluru", address: "HSR Layout" },
  { state: "Tamil Nadu", city: "Chennai", address: "Guindy" },
  { state: "Telangana", city: "Hyderabad", address: "Gachibowli" },
  { state: "West Bengal", city: "Kolkata", address: "Salt Lake" },
  { state: "Haryana", city: "Gurugram", address: "Sector 44" },
  { state: "Delhi", city: "New Delhi", address: "Connaught Place" },
  { state: "Uttar Pradesh", city: "Noida", address: "Sector 62" },
  { state: "Uttar Pradesh", city: "Lucknow", address: "Gomti Nagar" },
  { state: "Gujarat", city: "Ahmedabad", address: "Prahlad Nagar" },
  { state: "Gujarat", city: "Surat", address: "Ring Road" },
  { state: "Rajasthan", city: "Jaipur", address: "C-Scheme" },
  { state: "Madhya Pradesh", city: "Indore", address: "Vijay Nagar" },
  { state: "Punjab", city: "Ludhiana", address: "Model Town" },
  { state: "Kerala", city: "Kochi", address: "Kakkanad" },
  { state: "Odisha", city: "Bhubaneswar", address: "Saheed Nagar" },
  { state: "Assam", city: "Guwahati", address: "Zoo Road" },
  { state: "Bihar", city: "Patna", address: "Boring Road" },
  { state: "Chhattisgarh", city: "Raipur", address: "Shankar Nagar" },
  { state: "Jharkhand", city: "Ranchi", address: "Main Road" },
  { state: "Uttarakhand", city: "Dehradun", address: "Rajpur Road" },
  { state: "Andhra Pradesh", city: "Vijayawada", address: "Benz Circle" },
  { state: "Himachal Pradesh", city: "Shimla", address: "The Mall" },
];

export const officeStats = {
  total: offices.length,
  states: new Set(offices.map((o) => o.state)).size,
};
