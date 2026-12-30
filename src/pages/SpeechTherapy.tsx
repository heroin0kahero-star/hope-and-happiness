import { getServiceBySlug } from '../data/services';
import { ServiceDetail } from './ServiceDetail';

export default function SpeechTherapy() {
  return <ServiceDetail service={getServiceBySlug('speech-therapy')} />;
}
