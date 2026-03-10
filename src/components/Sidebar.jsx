import "../styles/sidebar.css";

function Sidebar({ todoCount }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <button className="add-task">
          <span className="icon">➕</span>
          작업 추가
        </button>
      </div>

      <div className="search-box">
        <span className="icon">🔍</span>
        <input type="text" placeholder="검색" />
      </div>

      <div className="sidebar-menu">
        <div className="menu-item active">
          <div className="menu-left">
            <span className="icon">📥</span>
            관리함
          </div>
          <span className="count">{todoCount}</span>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <span className="icon">📅</span>
            오늘
          </div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <span className="icon">📆</span>
            다음
          </div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <span className="icon">🏷️</span>
            필터 & 라벨
          </div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <span className="icon">✔️</span>
            완료한 작업
          </div>
        </div>
      </div>

      <div className="project-section">
        <h3>프로젝트</h3>
        <div className="menu-item project-item">
          <span className="icon">#</span>
          시작하기 👋
          <span className="project-count">13</span>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
