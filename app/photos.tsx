import { ReviewPage } from '../src/edit';
import { Questions } from '../src/questions';

export default function PhotosScreen() {
  return <ReviewPage title="Edit photos"><Questions group="photos" /></ReviewPage>;
}
