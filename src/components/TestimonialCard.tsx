"use client";
import * as React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface TestimonialCardProps {
  handleShuffle: () => void
  testimonial: string
  position: "front" | "middle" | "back"
  id: number
  author: string
  avatar: string
  verified: boolean
  hashtags: string
  stats: string[]
  date: string
}

export function TestimonialCard({ handleShuffle, testimonial, position, author, avatar, verified, hashtags, stats, date }: TestimonialCardProps) {
  const dragRef = React.useRef(0);
  const isFront = position === "front";

  return (
    <motion.div
      style={{
        zIndex: position === "front" ? 2 : position === "middle" ? 1 : 0,
        width: 340,
        padding: '20px 20px 16px',
      }}
      animate={{
        rotate: position === "front" ? -6 : position === "middle" ? 0 : 6,
        x: position === "front" ? "0%" : position === "middle" ? "33%" : "66%",
      }}
      drag={isFront}
      dragElastic={0.35}
      dragListener={isFront}
      dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
      onDragStart={(e) => {
        dragRef.current = (e as PointerEvent).clientX;
      }}
      onDragEnd={(e) => {
        if (dragRef.current - (e as PointerEvent).clientX > 150) {
          handleShuffle();
        }
        dragRef.current = 0;
      }}
      transition={{ duration: 0.35 }}
      className={`absolute left-0 top-0 select-none rounded-2xl border border-[#E2DFF5] bg-white/90 shadow-xl backdrop-blur-md ${
        isFront ? "cursor-grab active:cursor-grabbing" : ""
      }`}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, position: 'relative' }}>
          <Image src={avatar} alt={author} fill sizes="44px" style={{ objectFit: 'cover' }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600, fontSize: 14, color: '#16113A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {author}
            </span>
            {verified && (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#398afd" style={{ flexShrink: 0 }}>
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
              </svg>
            )}
          </div>
          {date && (
            <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 11, color: 'rgba(22,17,58,0.4)' }}>{date}</span>
          )}
        </div>
        {/* X / Twitter logo */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="rgba(22,17,58,0.3)" style={{ flexShrink: 0 }}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      </div>

      {/* Testimonial text */}
      <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 13.5, color: '#16113A', lineHeight: '1.6', marginBottom: 12 }}>
        {testimonial}
      </p>

      {/* Hashtags */}
      {hashtags && (
        <p style={{ fontFamily: 'var(--font-poppins)', fontSize: 13, color: '#398afd', marginBottom: 14, lineHeight: '1.4' }}>
          {hashtags}
        </p>
      )}

      {/* Divider */}
      <div style={{ height: 1, background: 'rgba(22,17,58,0.08)', marginBottom: 12 }} />

      {/* Stats row */}
      <div style={{ display: 'flex', gap: 20 }}>
        {[
          { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(22,17,58,0.4)" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>, val: stats[0] },
          { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(22,17,58,0.4)" strokeWidth="1.8"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>, val: stats[1] },
          { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(22,17,58,0.4)" strokeWidth="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>, val: stats[2] },
        ].map(({ icon, val }, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            {icon}
            <span style={{ fontFamily: 'var(--font-poppins)', fontSize: 12, color: 'rgba(22,17,58,0.4)' }}>{val}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
