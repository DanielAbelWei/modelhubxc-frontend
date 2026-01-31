import React from 'react';
import { Menu } from 'antd';
import type { MenuProps } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import logoSvg from '../../assets/images/logo.svg';
import phancyLogoSvg from '../../assets/images/phancy-logo.svg';
import styles from './index.module.css';

const menuItems: MenuProps['items'] = [
  { key: '/', label: '首页' },
  { key: '/model-compute', label: '模型 X 算力' },
  { key: '/enginex', label: 'EngineX引擎代码库' },
  { key: '/news', label: '新闻' },
  { key: '/community', label: '社区' },
];

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    navigate(e.key);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logoSection}>
          <img src={logoSvg} alt="信创模盒" className={styles.logo} />
          <span className={styles.divider}>|</span>
          <img src={phancyLogoSvg} alt="范式" className={styles.phancyLogo} />
        </div>
        <Menu
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
          className={styles.menu}
        />
      </div>
    </header>
  );
};

export default Header;
