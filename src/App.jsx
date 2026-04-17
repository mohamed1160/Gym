import React from 'react'
import AppRoter from './routes/AppRoter'
import { BrowserRouter } from 'react-router-dom'

export default function App() {
  return (
      <div>
          <BrowserRouter>
              <AppRoter />
          </BrowserRouter>
      </div>
  );
}
