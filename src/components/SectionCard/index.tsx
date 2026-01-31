import React from 'react';
import { RightOutlined } from '@ant-design/icons';
import styles from './index.module.css';

interface SectionCardProps {
  title: string;
  moreLink?: string;
  children?: React.ReactNode;
}

const SectionCard: React.FC<SectionCardProps> = ({ title, moreLink = '#', children }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3 className={styles.title}>{title}</h3>
        <a href={moreLink} className={styles.moreLink}>
          更多 <RightOutlined />
        </a>
      </div>
      <div className={styles.cardContent}>
        {children}
      </div>
    </div>
  );
};

export default SectionCard;
