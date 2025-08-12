import { getAllServiceAreas } from '../data/service-areas';

export function getStaticPaths() {
  const serviceAreas = getAllServiceAreas();
  
  return serviceAreas.map(area => ({
    params: { 
      slug: area.slug 
    },
    props: {
      serviceArea: area
    }
  }));
}