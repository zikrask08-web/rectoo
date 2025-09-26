import React from "react";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">MarkIn.</h2>
      <nav>
        <ul>
          <li><a href="#">Dashboard</a></li>
          <li><a href="#">Teachers</a></li>
          <li><a href="#">Subjects</a></li>
          <li><a href="#">Attendance</a></li>
          <li><a href="#">Notifications</a></li>
        </ul>
      </nav>
    </aside>
  );
}
