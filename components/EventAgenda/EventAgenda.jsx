import "./eventAgenda.css";

export default function EventAgenda() {
  return (
    <section className="agenda">
      <div className="agenda-container">
        <h2 className="agenda-title">Event Agenda</h2>

        <div className="agenda-grid">
          <div className="agenda-card">
            <h3>Welcome & Opening</h3>
            <p className="agenda-speaker">
              Sudipto Mitra, CRO Simplilearn
            </p>
            <p className="agenda-text">
              Why capability-building is now a board-level issue and what’s
              changing in the workforce landscape.
            </p>
          </div>
          <div className="agenda-card">
            <h3>
              Keynote:
              <br />
              What Enterprise Leaders Are Seeing on the Ground
            </h3>
            <p className="agenda-speaker">
              Rob Lauber, Former CLO McDonald’s
            </p>
            <p className="agenda-text">
              A grounded view of how AI and AI agents are reshaping work,
              workflows, and leadership across industries.
            </p>
          </div>
          <div className="agenda-card">
            <h3>Lunch & Executive Conversation</h3>
            <p className="agenda-speaker">Industry Experts Invited</p>
            <p className="agenda-text">
              What large enterprise talent ecosystems are learning about
              capability-building at scale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
