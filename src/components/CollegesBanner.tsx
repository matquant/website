import { Section } from './ui/Section';

export interface CollegeInfo {
  id: string;
  name: string;
  location: string;
  logoUrl: string;
}

const collegesData: CollegeInfo[] = [
  {
    id: 'umich',
    name: 'University of Michigan',
    location: 'Ann Arbor, MI',
    logoUrl: '/colleges/umich.svg'
  },
  {
    id: 'uchicago',
    name: 'University of Chicago',
    location: 'Chicago, IL',
    logoUrl: '/colleges/uchicago.svg'
  },
  {
    id: 'uf',
    name: 'University of Florida',
    location: 'Gainesville, FL',
    logoUrl: '/colleges/uf.svg'
  },
  {
    id: 'uark',
    name: 'University of Arkansas',
    location: 'Fayetteville, AR',
    logoUrl: '/colleges/uark.png'
  },
  {
    id: 'caltech',
    name: 'California Institute of Technology',
    location: 'Pasadena, CA',
    logoUrl: '/colleges/caltech.png'
  }
];

export const CollegesBanner = () => (
  <Section id="colleges" className="!pt-0">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl tracking-tight">Universities represented</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-10">
        {collegesData.map(college => (
          <li key={college.id} className="flex lg:flex-col gap-4 items-center lg:text-center">
            <img src={college.logoUrl} alt="" loading="lazy" className="w-12 h-12 object-contain" />
            <div>
              <p className="font-semibold">{college.name}</p>
              <p className="mt-1 text-sm text-muted">{college.location}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);
