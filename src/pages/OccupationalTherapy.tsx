import { getServiceBySlug } from '../data/services';
import { ServiceDetail } from './ServiceDetail';

export default function OccupationalTherapy() {
  return <ServiceDetail service={getServiceBySlug('occupational-therapy')} />;
}
