import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

const NODE_WIDTH = 120;
const NODE_HEIGHT = 50;
const H_GAP = 60;
const V_GAP = 80;

function buildDepthMap(topics) {
  const map = new Map(topics.map((topic) => [topic.topic_id, topic]));
  const depthCache = new Map();

  const getDepth = (topic) => {
    if (depthCache.has(topic.topic_id)) {
      return depthCache.get(topic.topic_id);
    }

    if (!topic.prerequisites?.length) {
      depthCache.set(topic.topic_id, 0);
      return 0;
    }

    const depth =
      Math.max(
        ...topic.prerequisites.map((prereqId) => {
          const prereq = map.get(prereqId);
          return prereq ? getDepth(prereq) : 0;
        }),
      ) + 1;

    depthCache.set(topic.topic_id, depth);
    return depth;
  };

  topics.forEach(getDepth);
  return depthCache;
}

export default function SkillTreeGraph({ topics, courseId }) {
  const navigate = useNavigate();

  const { positions, width, height } = useMemo(() => {
    const depthMap = buildDepthMap(topics);
    const columns = new Map();

    topics.forEach((topic) => {
      const depth = depthMap.get(topic.topic_id) || 0;
      const bucket = columns.get(depth) || [];
      bucket.push(topic);
      columns.set(depth, bucket);
    });

    const positionsResult = {};
    [...columns.entries()].forEach(([columnIndex, columnTopics]) => {
      columnTopics.forEach((topic, rowIndex) => {
        positionsResult[topic.topic_id] = {
          x: columnIndex * (NODE_WIDTH + H_GAP) + 24,
          y: rowIndex * (NODE_HEIGHT + V_GAP) + 60,
        };
      });
    });

    const maxColumn = Math.max(0, ...columns.keys());
    const tallestColumn = Math.max(1, ...[...columns.values()].map((items) => items.length));

    return {
      positions: positionsResult,
      width: (maxColumn + 1) * (NODE_WIDTH + H_GAP) + 60,
      height: tallestColumn * (NODE_HEIGHT + V_GAP) + 100,
    };
  }, [topics]);

  return (
    <div className="svg-shell">
      {/* CODEX_PLACEHOLDER: Replace with proper force-directed or dagre layout later */}
      {/* Recommended library for upgrade: https://github.com/dagrejs/dagre */}
      <svg width="100%" viewBox={`0 0 ${width} ${height}`} height={height} style={{ overflow: "visible" }}>
        {topics.map((topic) =>
          topic.prerequisites.map((prereqId) => {
            const prereqPosition = positions[prereqId];
            const currentPosition = positions[topic.topic_id];

            if (!prereqPosition || !currentPosition) {
              return null;
            }

            return (
              <line
                key={`${prereqId}-${topic.topic_id}`}
                x1={prereqPosition.x + NODE_WIDTH / 2}
                y1={prereqPosition.y + NODE_HEIGHT / 2}
                x2={currentPosition.x + NODE_WIDTH / 2}
                y2={currentPosition.y + NODE_HEIGHT / 2}
                stroke={topic.unlocked ? "#4ecca3" : "#555577"}
                strokeWidth="2"
                strokeDasharray={topic.unlocked ? "none" : "6,4"}
              />
            );
          }),
        )}

        {topics.map((topic) => {
          const position = positions[topic.topic_id];
          const background = topic.completed
            ? "var(--pixel-success)"
            : topic.unlocked
              ? "var(--pixel-primary)"
              : "var(--pixel-locked)";

          return (
            <g key={topic.topic_id}>
              <foreignObject x={position.x} y={position.y} width={NODE_WIDTH} height={NODE_HEIGHT}>
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    background,
                    border: "2px solid #000",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: topic.unlocked ? "pointer" : "not-allowed",
                    padding: 4,
                    boxShadow: "4px 4px 0 rgba(0, 0, 0, 0.35)",
                  }}
                  onClick={() => {
                    if (!topic.unlocked) return;
                    localStorage.setItem("last_course_id", String(courseId));
                    navigate(`/topic/${topic.topic_id}`);
                  }}
                  title={!topic.unlocked ? "Complete prerequisites first" : topic.title}
                >
                  <span
                    style={{
                      fontSize: 7,
                      fontFamily: "var(--pixel-font)",
                      color: "#000",
                      textAlign: "center",
                      lineHeight: 1.4,
                    }}
                  >
                    {topic.title.length > 14 ? `${topic.title.slice(0, 14)}..` : topic.title}
                  </span>
                  <span style={{ fontSize: 6, color: "#000" }}>
                    {Math.round((topic.mastery || 0) * 100)}%
                  </span>
                </div>
              </foreignObject>
            </g>
          );
        })}
      </svg>

      <div className="svg-legend">
        <div className="svg-legend-item">
          <span className="svg-swatch" style={{ background: "var(--pixel-locked)" }} />
          <span>🔴 LOCKED</span>
        </div>
        <div className="svg-legend-item">
          <span className="svg-swatch" style={{ background: "var(--pixel-primary)" }} />
          <span>🔵 AVAILABLE</span>
        </div>
        <div className="svg-legend-item">
          <span className="svg-swatch" style={{ background: "var(--pixel-success)" }} />
          <span>🟢 MASTERED</span>
        </div>
      </div>
      {/* CODEX_PLACEHOLDER: Future improvements: */}
      {/* 1. Use dagre-d3 for automatic hierarchical layout */}
      {/* 2. Add zoom/pan using d3-zoom */}
      {/* 3. Add animated pulse on unlocked nodes */}
      {/* 4. Add tooltip on hover showing topic description + prereqs */}
    </div>
  );
}
