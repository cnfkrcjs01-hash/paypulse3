import React from 'react';

interface CharacterGuideProps {
  variant: 'welcome' | 'calculator' | 'thinking' | 'waiting' | 'success' | 'error';
  message?: string;
}

const CharacterGuide: React.FC<CharacterGuideProps> = ({ variant, message }) => {
  const getCharacterData = () => {
    switch (variant) {
      case 'welcome':
        return {
          src: 'https://page.gensparksite.com/v1/base64_upload/7bddf1e07fe82182f2b268f74b14b1e7',
          alt: '환영하는 캐릭터',
          message: message || '안녕하세요! PayPulse에 오신 걸 환영합니다! 🎉',
        };
      case 'calculator':
        return {
          src: 'https://page.gensparksite.com/v1/base64_upload/01b50d1198c693929e938de0c381f190',
          alt: '계산하는 캐릭터',
          message: message || '4대보험을 정확하게 계산해드릴게요! 📊',
        };
      case 'thinking':
        return {
          src: 'https://page.gensparksite.com/v1/base64_upload/30046051c600ec39b0ccce4da375d42d',
          alt: '생각하는 캐릭터',
          message: message || 'AI가 데이터를 분석하고 있어요... 🤔',
        };
      case 'waiting':
        return {
          src: 'https://page.gensparksite.com/v1/base64_upload/6f8cb7c588ecb0c82c236b33c866155c',
          alt: '대기하는 캐릭터',
          message: message || '데이터를 기다리고 있어요! 📁',
        };
      case 'success':
        return {
          src: 'https://page.gensparksite.com/v1/base64_upload/e6b4af90c6679bb1d6fb60c30a6071ef',
          alt: '성공한 캐릭터',
          message: message || '분석이 완료되었어요! 🎯',
        };
      default:
        return {
          src: 'https://page.gensparksite.com/v1/base64_upload/7bddf1e07fe82182f2b268f74b14b1e7',
          alt: '기본 캐릭터',
          message: message || '무엇을 도와드릴까요? 😊',
        };
    }
  };

  const character = getCharacterData();

  return (
    <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm border">
      <img src={character.src} alt={character.alt} className="w-12 h-12 object-contain" />
      <div className="flex-1">
        <p className="text-sm text-gray-700 dark:text-gray-300">{character.message}</p>
      </div>
    </div>
  );
};

export default CharacterGuide;

