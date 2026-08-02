'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import * as React from 'react'

export type IMenu = {
  id: number;
  title: string;
  url: string;
  dropdown?: boolean;
  items?: IMenu[];
};

type MenuProps = {
  list: IMenu[];
};

const Menu = ({ list }: MenuProps) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <MotionConfig transition={{ bounce: 0, type: 'tween' }}>
      <nav style={{ position: 'relative' }}>
        <ul style={{ display: 'flex', alignItems: 'center', gap: '32px', listStyle: 'none', margin: 0, padding: 0 }}>
          {list?.map((item) => {
            return (
              <li key={item.id} style={{ position: 'relative' }}>
                <Link
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '6px',
                    padding: '8px 16px',
                    transition: 'all 0.2s ease',
                    backgroundColor: hovered === item?.id ? 'rgba(0, 0, 0, 0.08)' : 'transparent',
                    textDecoration: 'none',
                    color: 'inherit'
                  }}
                  onMouseEnter={() => setHovered(item.id)}
                  onMouseLeave={() => setHovered(null)}
                  href={item?.url}
                >
                  {item?.title}
                </Link>
                {hovered === item?.id && !item?.dropdown && (
                  <motion.div
                    layout
                    layoutId={`cursor`}
                    className={'absolute h-0.5 w-full bg-foreground'}
                  />
                )}
                {item?.dropdown && hovered === item?.id && (
                  <div
                    className='absolute left-0 top-full'
                    onMouseEnter={() => setHovered(item.id)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <motion.div
                      layout
                      transition={{ bounce: 0 }}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 10, opacity: 0 }}
                      style={{
                        borderRadius: '8px',
                        backgroundColor: '#ffffff',
                        color: '#333333',
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        padding: '12px 0',
                        marginTop: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        width: '240px',
                        overflow: 'hidden',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                      }}
                      layoutId={'cursor'}
                    >
                      {item?.items?.map((nav) => {
                        return (
                          <motion.a
                            key={`link-${nav?.id}`}
                            href={`${nav?.url}`}
                            style={{
                              width: '100%',
                              padding: '12px 24px',
                              fontSize: '15px',
                              transition: 'background-color 0.2s ease',
                              textDecoration: 'none',
                              color: 'inherit',
                              display: 'block'
                            }}
                            whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.04)' }}
                          >
                            {nav?.title}
                          </motion.a>
                        );
                      })}
                    </motion.div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </MotionConfig>
  );
};

export default Menu;
