import { lazy, Suspense } from 'react';
import Loading from '../components/loading';

const Home = lazy(() => import('./home'));
const NotFound = lazy(() => import('./not-found'));
const LazyHome = () => (
  <Suspense fallback={<Loading/>}>
    <Home />
  </Suspense>
);
const LazyNotFound = () => (
  <Suspense fallback={<Loading/>}>
    <NotFound />
  </Suspense>
);
export { LazyHome, LazyNotFound }
