import { Icon } from '@/components/icons/Icon';
import { Doodle } from '@/components/sketches/Doodle';
import {
  ARCHAEOLOGICAL_POINTS,
  HISTORICAL_SOURCES_ROOT,
  LITERARY_TREE,
  type SourceNode,
} from '../data/sourceTree';

function TreeNode({ node, depth = 0 }: { node: SourceNode; depth?: number }) {
  const tone = node.tone ?? 'neutral';
  const hasChildren = Boolean(node.children?.length);

  return (
    <div className={`tree-node tree-node--${tone}`} data-depth={depth}>
      <div className="tree-label">
        <span className="tree-bullet" aria-hidden="true" />
        <span className="tree-label-text">{node.label}</span>
        {node.note ? <span className="tree-label-note">{node.note}</span> : null}
      </div>

      {hasChildren && node.layout === 'row' ? (
        <div className="tree-chips">
          {node.children?.map((child) => (
            <span key={child.id} className="tree-chip">
              {child.label}
            </span>
          ))}
        </div>
      ) : null}

      {hasChildren && node.layout !== 'row' ? (
        <div className="tree-children">
          {node.children?.map((child) => (
            <TreeNode key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function SourceTree() {
  return (
    <div className="source-tree">
      <div className="tree-root">
        <span className="tree-root-badge mono">ROOT</span>
        <div className="tree-root-copy">
          <h4>{HISTORICAL_SOURCES_ROOT.label}</h4>
          <p>{HISTORICAL_SOURCES_ROOT.note}</p>
        </div>
        <Doodle name="magnifier" size={42} className="tree-root-doodle" />
      </div>

      <div className="tree-fork" aria-hidden="true">
        <span />
        <i />
        <span />
      </div>

      <div className="tree-columns">
        <section className="tree-panel tree-panel--literary" aria-label="Literary sources branch">
          <header className="tree-panel-head">
            <span className="branch-numeral" aria-hidden="true">I</span>
            <div>
              <h4>Literary Sources</h4>
              <p>Written texts. Two categories →</p>
            </div>
            <Doodle name="palm" size={38} className="tree-panel-doodle" />
          </header>
          <div className="tree-panel-body">
            {LITERARY_TREE.map((node) => (
              <TreeNode key={node.id} node={node} />
            ))}
          </div>
        </section>

        <aside className="tree-panel tree-panel--arch" aria-label="Archaeological sources branch">
          <header className="tree-panel-head">
            <span className="branch-numeral branch-numeral--teal" aria-hidden="true">II</span>
            <div>
              <h4>Archaeological Sources</h4>
              <p>Material clues — the more reliable family.</p>
            </div>
            <Doodle name="pot" size={38} className="tree-panel-doodle" />
          </header>

          <div className="arch-verdict">
            <span className="arch-stamp" aria-hidden="true">
              MORE RELIABLE
            </span>
            <p className="arch-vs">
              Literary <span aria-hidden="true">vs</span> Archaeological
            </p>
            <p className="arch-winner">
              Archaeology takes <em>precedence</em>.
            </p>
          </div>

          <ul className="arch-points">
            {ARCHAEOLOGICAL_POINTS.map((point, index) => (
              <li key={point}>
                <span className="arch-num mono">0{index + 1}</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <p className="arch-foot">
            <Icon name="spark" size={16} />
            That is why archaeology matters most for Ancient India.
          </p>
        </aside>
      </div>
    </div>
  );
}
