'use client';

import React, { useEffect, useState } from 'react';
import { useLayout } from '../context/LayoutContext';
import { videoAnimationsData } from '../data/videoAnimationsData';
import { videoClip, videoPoster } from '../utils/media';
import { startAtTop } from '../utils/scroll';
import ContactCta from './ContactCta';
import FooterSection from './FooterSection';
import PaintTitle from './PaintTitle';
import WorkTile from './WorkTile';
import './WorkPages.css';

const kindOf = ({ videoType = '' }) => {
  if (/^logo/i.test(videoType)) return 'logos';
  return videoType === 'Book Trailer' ? 'trailers' : 'films';
};
const KINDS = [['all', 'All'], ['logos', 'Logos'], ['trailers', 'Book trailers'], ['films', 'Promos & films']];
const videosOf = (kind) => (kind === 'all' ? videoAnimationsData : videoAnimationsData.filter((project) => kindOf(project) === kind));

const VideoAnimationsPage = (props) => {
  const context = useLayout();
  const setLoaded = props.setLoaded ?? context.setLoaded;
  const [kind, setKind] = useState('all');

  useEffect(() => {
    startAtTop();
    if (setLoaded) setLoaded(true);
  }, [setLoaded]);

  return (
    <div className="work-page">
      <PaintTitle as="h1" first="video" last="animations" />
      <div className="kinds" role="group" aria-label="Show">
        {KINDS.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={kind === key} onClick={() => setKind(key)}>
            {label} <span>{videosOf(key).length}</span>
          </button>
        ))}
      </div>
      <div className={`screens ${kind === 'all' ? 'screens--all' : ''}`}>
        {videosOf(kind).map((project, i) => (
          <WorkTile
            key={`${kind}-${project.slug}`}
            project={project}
            picture={{ src: videoPoster(project, kind === 'all' && i === 0 ? 1280 : 640) }}
            clip={videoClip(project, 1, 7, 640)}
          />
        ))}
      </div>
      <ContactCta title="Want your story in motion?" service="video" />
      <FooterSection />
    </div>
  );
};

export default VideoAnimationsPage;
