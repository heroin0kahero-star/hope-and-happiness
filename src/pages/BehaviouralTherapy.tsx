import { getServiceBySlug } from '../data/services';
import { ServiceDetail } from './ServiceDetail';

export default function BehaviouralTherapy() {
  return <ServiceDetail service={getServiceBySlug('behavioural-therapy')} />;
}
