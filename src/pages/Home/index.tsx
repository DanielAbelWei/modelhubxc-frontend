import React from 'react';
import { Button, Tag } from 'antd';
import { RightOutlined } from '@ant-design/icons';
import styles from './index.module.css';

// 热门推理引擎数据
const engineList = [
  {
    id: 1,
    name: 'EngineX-MetaX/enginex-c_series-vllm',
    desc: '运行于沐曦曦云C系列算力卡的【文本生成】引擎 vLLM 特制优化版本，基于 transformer 架构，支...',
    tags: ['沐曦', '曦云C500'],
  },
  {
    id: 2,
    name: 'EngineX-lluvatar/enginex-mr_series-...',
    desc: '运行于【天数智芯-智铠】系列算力卡的【文本生成图片】引擎，基于 diffusion 架构，支持 Stable...',
    tags: ['天数智芯', '智铠100'],
  },
  {
    id: 3,
    name: 'EngineX-lluvatar/enginex-bi_series-tts',
    desc: '运行于【天数智芯-天垓】系列算力卡的【语音合成】引擎，基于 transformer 和 diffusion 架构，支持...',
    tags: ['天数智芯', '天垓100'],
  },
  {
    id: 4,
    name: 'EngineX-Cambricon/enginex-mlu370-vl',
    desc: '运行于【寒武纪 MLU370】系列算力卡的【视觉多模态理解】推理引擎，基于 transformer 架构，支...',
    tags: ['寒武纪', 'MLU370-X4'],
  },
  {
    id: 5,
    name: 'EngineX-Kunlunxin/enginex-r_series-asr',
    desc: '运行于【昆仑芯 R200】系列算力卡的【语音识别】引擎，基于 transformer 架构，支持 SenseVoice...',
    tags: ['昆仑芯', 'R200-8F'],
  },
];

// 热门模型库数据
const modelList = [
  {
    id: 1,
    name: '通义千问3-Omni-30B-A3B-Instruct',
    repo: 'Qwen/Qwen3-Omni-30B-A3B...',
    tag: '统一多模态',
  },
  {
    id: 2,
    name: 'DeepSeek-OCR',
    repo: 'deepseek-ai/DeepSeek-OCR',
    tag: '多模态对话',
  },
  {
    id: 3,
    name: '通义千问2.5-0.5B-Instruct-GGUF',
    repo: 'Qwen/Qwen2.5-0.5B-Instruct-...',
    tag: '文本生成',
  },
  {
    id: 4,
    name: 'InternVL2_5-4B',
    repo: 'OpenGVLab/InternVL2_5...',
    tag: '视觉多模态理解',
  },
  {
    id: 5,
    name: 'MiniMax-M2-GGUF',
    repo: 'unsloth/MiniMax-M2-GGUF',
    tag: '文本生成',
  },
  {
    id: 6,
    name: '通义千问3-4B-Instruct-2507',
    repo: 'Qwen/Qwen3-4B-Instruct-2507',
    tag: '文本生成',
  },
  {
    id: 7,
    name: 'Winter_hanfu_lora',
    repo: 'YorickHe/Winter_hanfu_lora',
    tag: '文本生成图片',
  },
];

const Home: React.FC = () => {
  return (
    <div className={styles.home}>
      {/* 背景装饰 */}
      <div className={styles.bgDecorations}>
        <div className={styles.cube1}></div>
        <div className={styles.cube2}></div>
        <div className={styles.cube3}></div>
        <div className={styles.dot1}></div>
        <div className={styles.dot2}></div>
        <div className={styles.dot3}></div>
        <div className={styles.line1}></div>
        <div className={styles.line2}></div>
      </div>

      <div className={styles.container}>
        {/* 左侧 Hero 区域 */}
        <div className={styles.heroSection}>
          <h1 className={styles.heroTitle}>
            信创模盒
            <br />
            ModelHub XC
          </h1>
          <h2 className={styles.heroSubtitle}>最新最全的国产化算力社区</h2>
          <p className={styles.heroDesc}>
            国内开发者互帮互助的AI乐园，让模型在国产化算力上生根发芽，提供国产化算力开发经验分享
          </p>
          <Button type="primary" size="large" className={styles.joinBtn}>
            立即加入 <RightOutlined />
          </Button>
        </div>

        {/* 右侧卡片区域 */}
        <div className={styles.cardsSection}>
          {/* 热门推理引擎 */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>热门推理引擎</h3>
              <a href="/enginex" className={styles.moreLink}>更多</a>
            </div>
            <div className={styles.cardContent}>
              {engineList.map((item) => (
                <div key={item.id} className={styles.engineItem}>
                  <h4 className={styles.engineName}>{item.name}</h4>
                  <p className={styles.engineDesc}>{item.desc}</p>
                  <div className={styles.engineTags}>
                    {item.tags.map((tag) => (
                      <Tag key={tag} className={styles.engineTag}>{tag}</Tag>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 热门模型库 */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>热门模型库</h3>
              <a href="/model-compute" className={styles.moreLink}>更多</a>
            </div>
            <div className={styles.cardContent}>
              {modelList.map((item) => (
                <div key={item.id} className={styles.modelItem}>
                  <div className={styles.modelInfo}>
                    <h4 className={styles.modelName}>{item.name}</h4>
                    <p className={styles.modelRepo}>{item.repo}</p>
                  </div>
                  <Tag className={styles.modelTag} bordered={false}>{item.tag}</Tag>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
