import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import Home from '../pages/home/Home';
import About from '../pages/about/About';
import TimeTable from '../pages/timetable/TimeTable';
import Class from '../pages/classes/Classes';
import ClassDetails from '../pages/classes/ClassDetails';
import Blog from '../pages/blogs/Blog';
import BlogDetails from '../pages/blogs/BlogDetails';

import { Routes, Route } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Classes from '../pages/classes/Classes';
export default function AppRoter() {
  return (
      <Routes>
          <Route element={<Layout />}>
              {/* Main Pages */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/timetable" element={<TimeTable />} />

              <Route path="/classes">
                  <Route index element={<Classes />} />
                  <Route path=":id" element={<ClassDetails />} />
              </Route>

              <Route path="/blog">
                  <Route index element={<Blog />} />
                  <Route path=":id" element={<BlogDetails />} />
              </Route>
          </Route>
      </Routes>
  );
}
