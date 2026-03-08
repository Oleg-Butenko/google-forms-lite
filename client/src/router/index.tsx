import { createBrowserRouter } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import FormBuilderPage from '../pages/FormBuilderPage';
import FormFillerPage from '../pages/FormFillerPage';
import FormResponsesPage from '../pages/FormResponsesPage';

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/forms/new', element: <FormBuilderPage /> },
  { path: '/forms/:id/fill', element: <FormFillerPage /> },
  { path: '/forms/:id/responses', element: <FormResponsesPage /> },
]);
