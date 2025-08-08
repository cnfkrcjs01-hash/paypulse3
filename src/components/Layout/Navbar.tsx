import React from 'react';

type NavbarProps = {
  onToggleSidebar: () => void;
  uploadedFilesCount: number;
};

const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, uploadedFilesCount }) => {
  return (
    <div className="h-14 px-4 flex items-center justify-between border-b bg-white">
      <button onClick={onToggleSidebar} className="px-3 py-1 border rounded">
        사이드바
      </button>
      <div className="text-sm">업로드 파일: {uploadedFilesCount}개</div>
    </div>
  );
};

export default Navbar;

