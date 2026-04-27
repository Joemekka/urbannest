import React from 'react';
import Link from 'next/link';

const Nav = () => {
  const menu = [1, 2, 3, 4, 5];
  return (
    <div>
      <div>
        {menu.map((el, index) => (
          <ul key={index}>
            <li>analytics</li>
          </ul>
        ))}
      </div>
    </div>
  );
};

export default Nav;
