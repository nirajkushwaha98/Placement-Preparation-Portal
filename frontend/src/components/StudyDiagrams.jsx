import React from 'react';

/* Small SVG diagrams for the Study Notes page. Colours come from Tailwind
   classes, so they follow the Day and Night themes automatically. */

const Svg = ({ title, viewBox, children }) => (
  <svg
    viewBox={viewBox}
    role="img"
    aria-label={title}
    className="w-full h-auto max-h-72"
  >
    <title>{title}</title>
    {children}
  </svg>
);

const T = ({ x, y, children, anchor = 'middle', muted = false, size = 13, weight = 500 }) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fontSize={size}
    fontWeight={weight}
    className={muted ? 'fill-slate-400' : 'fill-slate-200'}
  >
    {children}
  </text>
);

const Cell = ({ x, y, w = 64, h = 40, label, active = false }) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={6}
      className={active ? 'fill-blue-500/20 stroke-blue-500' : 'fill-slate-900 stroke-slate-500'}
      strokeWidth={1.5}
    />
    <T x={x + w / 2} y={y + h / 2 + 5}>{label}</T>
  </g>
);

const Arrow = ({ x1, y1, x2, y2 }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-slate-400" strokeWidth={1.5} />
    <polygon
      points={`${x2},${y2} ${x2 - 7 * Math.sign(x2 - x1 || 0.0001)},${y2 - 4} ${x2 - 7 * Math.sign(x2 - x1 || 0.0001)},${y2 + 4}`}
      className="fill-slate-400"
    />
  </g>
);

export const ArrayDiagram = () => {
  const vals = [12, 7, 25, 3, 18, 9];
  return (
    <Svg title="An array of six numbers stored side by side, with indexes 0 to 5" viewBox="0 0 520 150">
      {vals.map((v, i) => (
        <g key={i}>
          <Cell x={20 + i * 80} y={40} w={72} label={v} active={i === 2} />
          <T x={56 + i * 80} y={104} muted>{`index ${i}`}</T>
        </g>
      ))}
      <T x={260} y={26} muted>Elements sit next to each other in memory</T>
      <T x={260} y={136} muted>Reading arr[2] jumps straight to 25 in one step</T>
    </Svg>
  );
};

export const LinkedListDiagram = () => {
  const vals = [10, 20, 30, 40];
  return (
    <Svg title="A singly linked list: each node holds a value and a pointer to the next node" viewBox="0 0 560 140">
      <T x={30} y={24} muted anchor="start">head</T>
      <Arrow x1={36} y1={32} x2={36} y2={52} />
      {vals.map((v, i) => (
        <g key={i}>
          <rect x={20 + i * 130} y={54} width={60} height={40} rx={6} className="fill-slate-900 stroke-slate-500" strokeWidth={1.5} />
          <rect x={80 + i * 130} y={54} width={40} height={40} rx={6} className="fill-blue-500/20 stroke-blue-500" strokeWidth={1.5} />
          <T x={50 + i * 130} y={79}>{v}</T>
          {i < vals.length - 1 ? (
            <Arrow x1={100 + i * 130} y1={74} x2={148 + i * 130} y2={74} />
          ) : (
            <T x={100 + i * 130} y={79} size={11}>null</T>
          )}
        </g>
      ))}
      <T x={280} y={125} muted>value | next pointer</T>
    </Svg>
  );
};

export const StackQueueDiagram = () => (
  <Svg title="A stack where the last item in is the first out, and a queue where the first item in is the first out" viewBox="0 0 560 210">
    <T x={100} y={20} weight={600}>Stack (LIFO)</T>
    {['C', 'B', 'A'].map((v, i) => (
      <Cell key={v} x={60} y={64 + i * 44} w={80} label={v} active={i === 0} />
    ))}
    <Arrow x1={100} y1={34} x2={100} y2={60} />
    <T x={160} y={50} anchor="start" muted size={11}>push / pop here</T>

    <T x={400} y={20} weight={600}>Queue (FIFO)</T>
    {['A', 'B', 'C'].map((v, i) => (
      <Cell key={v} x={310 + i * 70} y={80} w={64} label={v} active={i === 0} />
    ))}
    <T x={342} y={140} muted size={11}>front</T>
    <T x={482} y={140} muted size={11}>rear</T>
    <Arrow x1={290} y1={100} x2={308} y2={100} />
    <T x={400} y={176} muted size={11}>dequeue from front, enqueue at rear</T>
  </Svg>
);

export const TreeDiagram = () => {
  const nodes = {
    8: [280, 34], 3: [160, 104], 10: [400, 104], 1: [100, 174], 6: [220, 174], 14: [450, 174],
  };
  const edges = [[8, 3], [8, 10], [3, 1], [3, 6], [10, 14]];
  return (
    <Svg title="A binary search tree with root 8; smaller values go left and larger values go right" viewBox="0 0 560 240">
      {edges.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className="stroke-slate-500" strokeWidth={1.5} />
      ))}
      {Object.entries(nodes).map(([v, [x, y]]) => (
        <g key={v}>
          <circle cx={x} cy={y} r={20} className={v === '8' ? 'fill-blue-500/20 stroke-blue-500' : 'fill-slate-900 stroke-slate-500'} strokeWidth={1.5} />
          <T x={x} y={y + 5}>{v}</T>
        </g>
      ))}
      <T x={308} y={30} anchor="start" muted size={11}>root</T>
      <T x={20} y={228} anchor="start" muted size={12}>Inorder (left, node, right): 1, 3, 6, 8, 10, 14</T>
    </Svg>
  );
};

export const GraphDiagram = () => {
  const n = { A: [80, 105], B: [210, 40], C: [210, 170], D: [370, 40], E: [370, 170] };
  const edges = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'E'], ['D', 'E']];
  return (
    <Svg title="A graph with five nodes A to E connected by five edges" viewBox="0 0 560 210">
      {edges.map(([a, b]) => (
        <line key={a + b} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} className="stroke-slate-500" strokeWidth={1.5} />
      ))}
      {Object.entries(n).map(([k, [x, y]]) => (
        <g key={k}>
          <circle cx={x} cy={y} r={20} className={k === 'A' ? 'fill-blue-500/20 stroke-blue-500' : 'fill-slate-900 stroke-slate-500'} strokeWidth={1.5} />
          <T x={x} y={y + 5}>{k}</T>
        </g>
      ))}
      <T x={440} y={80} anchor="start" muted size={12}>Adjacency list</T>
      <T x={440} y={102} anchor="start" size={12}>A: B, C</T>
      <T x={440} y={120} anchor="start" size={12}>B: A, D</T>
      <T x={440} y={138} anchor="start" size={12}>C: A, E</T>
      <T x={440} y={156} anchor="start" size={12}>D: B, E</T>
      <T x={440} y={174} anchor="start" size={12}>E: C, D</T>
    </Svg>
  );
};

export const SortingDiagram = () => {
  const rows = [
    { label: 'Start', vals: [5, 3, 8, 1], hi: [] },
    { label: 'Compare 5 and 3, swap', vals: [3, 5, 8, 1], hi: [0, 1] },
    { label: 'Compare 8 and 1, swap', vals: [3, 5, 1, 8], hi: [2, 3] },
  ];
  return (
    <Svg title="One bubble sort pass on 5, 3, 8, 1: the largest value 8 moves to the end" viewBox="0 0 560 190">
      {rows.map((r, ri) => (
        <g key={ri}>
          <T x={20} y={34 + ri * 54} anchor="start" muted size={12}>{r.label}</T>
          {r.vals.map((v, i) => (
            <Cell key={i} x={300 + i * 60} y={14 + ri * 54} w={52} h={34} label={v} active={r.hi.includes(i)} />
          ))}
        </g>
      ))}
      <T x={20} y={180} anchor="start" muted size={12}>After one pass the largest value is in its final place</T>
    </Svg>
  );
};

export const RecursionDiagram = () => {
  const frames = [
    { call: 'factorial(4)', note: 'waits for 4 x factorial(3)', ret: '24' },
    { call: 'factorial(3)', note: 'waits for 3 x factorial(2)', ret: '6' },
    { call: 'factorial(2)', note: 'waits for 2 x factorial(1)', ret: '2' },
    { call: 'factorial(1)', note: 'base case', ret: '1' },
  ];
  return (
    <Svg title="The call stack for factorial(4): each call waits until the base case returns 1" viewBox="0 0 560 230">
      {frames.map((f, i) => (
        <g key={f.call}>
          <rect x={20 + i * 20} y={14 + i * 52} width={300} height={42} rx={6} className={i === 3 ? 'fill-blue-500/20 stroke-blue-500' : 'fill-slate-900 stroke-slate-500'} strokeWidth={1.5} />
          <T x={32 + i * 20} y={31 + i * 52} anchor="start" weight={600} size={12}>{f.call}</T>
          <T x={32 + i * 20} y={47 + i * 52} anchor="start" muted size={11}>{f.note}</T>
          <T x={350} y={40 + i * 52} anchor="start" size={12} muted>returns</T>
          <T x={410} y={40 + i * 52} anchor="start" weight={600}>{f.ret}</T>
        </g>
      ))}
    </Svg>
  );
};

export const DpDiagram = () => {
  const vals = [0, 1, 1, 2, 3, 5, 8, 13];
  return (
    <Svg title="A table of Fibonacci numbers where each value is the sum of the two before it" viewBox="0 0 560 150">
      {vals.map((v, i) => (
        <g key={i}>
          <Cell x={14 + i * 66} y={44} w={58} label={v} active={i === 7} />
          <T x={43 + i * 66} y={108} muted size={11}>{`f(${i})`}</T>
        </g>
      ))}
      <T x={280} y={26} muted size={12}>Each answer is stored once and reused: f(7) = f(6) + f(5) = 8 + 5</T>
      <T x={280} y={136} muted size={12}>Without the table the same values are recomputed many times</T>
    </Svg>
  );
};

export const BigODiagram = () => {
  const rows = [
    ['O(1)', 30], ['O(log n)', 70], ['O(n)', 150], ['O(n log n)', 230], ['O(n^2)', 340], ['O(2^n)', 420],
  ];
  return (
    <Svg title="Growth rates from fastest to slowest: constant, logarithmic, linear, n log n, quadratic, exponential" viewBox="0 0 560 220">
      {rows.map(([label, w], i) => (
        <g key={label}>
          <T x={20} y={30 + i * 32} anchor="start" size={12}>{label}</T>
          <rect x={110} y={16 + i * 32} width={w} height={18} rx={4} className={i < 3 ? 'fill-emerald-500/30 stroke-emerald-500' : i < 5 ? 'fill-amber-500/30 stroke-amber-500' : 'fill-rose-500/30 stroke-rose-500'} strokeWidth={1.2} />
        </g>
      ))}
      <T x={540} y={212} anchor="end" muted size={11}>Not to scale: longer bar means more work as n grows</T>
    </Svg>
  );
};

export const DIAGRAMS = {
  bigo: BigODiagram,
  array: ArrayDiagram,
  linkedlist: LinkedListDiagram,
  stackqueue: StackQueueDiagram,
  tree: TreeDiagram,
  graph: GraphDiagram,
  sorting: SortingDiagram,
  recursion: RecursionDiagram,
  dp: DpDiagram,
};
