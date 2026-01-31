import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import Header from './components/Header';
import Home from './pages/Home';
import './styles/global.css';

const App: React.FC = () => {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 6,
        },
      }}
    >
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/model-compute" element={<PlaceholderPage title="模型 X 算力" />} />
          <Route path="/enginex" element={<PlaceholderPage title="EngineX引擎代码库" />} />
          <Route path="/news" element={<PlaceholderPage title="新闻" />} />
          <Route path="/community" element={<PlaceholderPage title="社区" />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
};

// 占位页面组件
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      color: '#999',
      background: '#f5f7fa'
    }}>
      {title} - 页面开发中...
    </div>
  );
};

export default App;
