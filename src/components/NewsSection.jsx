import React from 'react';
import { Newspaper, ArrowRight } from 'lucide-react';
import { newsList } from './newsData';

const NewsSection = () => (
  <div style={{ margin: '32px 0' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
      <Newspaper size={20} color="#D4AF37" />
      <span style={{ fontWeight: 600, fontSize: 18, color: 'var(--color-gold-primary)' }}>Berita & Info Terkini</span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {newsList.map((news, i) => (
        <a key={i} href={news.link} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: 16, textDecoration: 'none', color: 'inherit', display: 'block', transition: 'background 0.2s' }}>
          <div style={{ fontSize: 14, color: '#94A3B8', marginBottom: 4 }}>{news.date}</div>
          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{news.title}</div>
          <div style={{ fontSize: 14, color: '#cbd5e1', marginBottom: 4 }}>{news.summary}</div>
          <span style={{ fontSize: 13, color: 'var(--color-gold-primary)', display: 'flex', alignItems: 'center', gap: 4 }}>Baca Selengkapnya <ArrowRight size={14} /></span>
        </a>
      ))}
    </div>
  </div>
);

export default NewsSection;
