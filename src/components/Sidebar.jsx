import "../styles/sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>작업 추가</h2>
      </div>

      <div className="sidebar-menu">
        <div className="menu-item active">관리함</div>
        <div className="menu-item">오늘</div>
        <div className="menu-item">다음</div>
        <div className="menu-item">필터 & 라벨</div>
        <div className="menu-item">완료한 작업</div>
      </div>

      <div className="project-section">
        <h3>프로젝트</h3>
        <div className="menu-item">시작하기 👋</div>
      </div>
    </div>
  );
}

export default Sidebar;
