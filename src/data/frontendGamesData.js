/**
 * Interactive Visual CSS Games
 * 1) Flexbox Pond (Flexbox Froggy-inspired, 12 progressive levels)
 * 2) Grid Garden (CSS Grid Garden-inspired, 20 progressive levels)
 */

const GARDEN_BASE_CSS = {
  display: 'grid',
  gridTemplateColumns: 'repeat(5, 20%)',
  gridTemplateRows: 'repeat(5, 20%)'
};

export const GAME_TRACKS = [
  {
    id: 'flexbox',
    title: 'Flexbox Pond',
    subtitle: 'Guide every frog onto its matching lilypad using live CSS Flexbox.',
    badge: 'CSS FLEXBOX',
    accent: '#10B981',
    boardTheme: 'pond',
    levels: [
      {
        id: 'flex-1',
        title: 'Right Bank Hop',
        instructions:
          'Welcome to Flexbox Pond! Help the green frog reach the lilypad on the right side of the pond using the `justify-content` property, which aligns items horizontally.',
        hints: ['justify-content: flex-end;', 'Try values: flex-start, flex-end, center'],
        propertyChips: [
          { prop: 'justify-content', values: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around'] }
        ],
        selector: '#pond',
        preCss: 'display: flex;',
        actors: [{ id: 'f1', color: 'emerald', label: 'Frog' }],
        targetContainerCss: { display: 'flex', justifyContent: 'flex-end' },
        baseActorContainerCss: { display: 'flex' },
        starterCode: '',
        solutionCode: 'justify-content: flex-end;',
        matchMode: 'rect'
      },
      {
        id: 'flex-2',
        title: 'Center Island',
        instructions:
          'Use `justify-content` again to guide both frogs to the center of the pond.',
        hints: ['justify-content: center;'],
        propertyChips: [
          { prop: 'justify-content', values: ['flex-start', 'flex-end', 'center', 'space-between'] }
        ],
        selector: '#pond',
        preCss: 'display: flex;',
        actors: [
          { id: 'f1', color: 'emerald', label: 'Frog 1' },
          { id: 'f2', color: 'amber', label: 'Frog 2' }
        ],
        targetContainerCss: { display: 'flex', justifyContent: 'center' },
        baseActorContainerCss: { display: 'flex' },
        starterCode: '',
        solutionCode: 'justify-content: center;',
        matchMode: 'rect'
      },
      {
        id: 'flex-3',
        title: 'Even Pond Drift',
        instructions:
          'The three lilypads have equal breathing room around each of them. Use `justify-content` with `space-around` so every frog lands safely.',
        hints: ['justify-content: space-around;'],
        propertyChips: [
          { prop: 'justify-content', values: ['space-around', 'space-between', 'space-evenly', 'center'] }
        ],
        selector: '#pond',
        preCss: 'display: flex;',
        actors: [
          { id: 'f1', color: 'emerald', label: 'Emerald' },
          { id: 'f2', color: 'amber', label: 'Amber' },
          { id: 'f3', color: 'coral', label: 'Coral' }
        ],
        targetContainerCss: { display: 'flex', justifyContent: 'space-around' },
        baseActorContainerCss: { display: 'flex' },
        starterCode: '',
        solutionCode: 'justify-content: space-around;',
        matchMode: 'rect'
      },
      {
        id: 'flex-4',
        title: 'Edge-to-Edge Stretch',
        instructions:
          'Now the outer lilypads sit flush against the edges of the pond. Use `justify-content: space-between;` to push the outer frogs to the edges.',
        hints: ['justify-content: space-between;'],
        propertyChips: [
          { prop: 'justify-content', values: ['space-between', 'space-around', 'space-evenly'] }
        ],
        selector: '#pond',
        preCss: 'display: flex;',
        actors: [
          { id: 'f1', color: 'emerald', label: 'Emerald' },
          { id: 'f2', color: 'amber', label: 'Amber' },
          { id: 'f3', color: 'coral', label: 'Coral' }
        ],
        targetContainerCss: { display: 'flex', justifyContent: 'space-between' },
        baseActorContainerCss: { display: 'flex' },
        starterCode: '',
        solutionCode: 'justify-content: space-between;',
        matchMode: 'rect'
      },
      {
        id: 'flex-5',
        title: 'Deep Water Dive',
        instructions:
          'Use `align-items` to move the frogs vertically to the bottom of the pond (`flex-end`).',
        hints: ['align-items: flex-end;'],
        propertyChips: [
          { prop: 'align-items', values: ['flex-start', 'flex-end', 'center', 'stretch'] }
        ],
        selector: '#pond',
        preCss: 'display: flex;',
        actors: [
          { id: 'f1', color: 'emerald', label: 'Emerald' },
          { id: 'f2', color: 'amber', label: 'Amber' },
          { id: 'f3', color: 'coral', label: 'Coral' }
        ],
        targetContainerCss: { display: 'flex', alignItems: 'flex-end' },
        baseActorContainerCss: { display: 'flex' },
        starterCode: '',
        solutionCode: 'align-items: flex-end;',
        matchMode: 'rect'
      },
      {
        id: 'flex-6',
        title: 'Bullseye Center',
        instructions:
          'Lead the frog to the very center of the pond using both `justify-content` and `align-items` together.',
        hints: ['justify-content: center;\nalign-items: center;'],
        propertyChips: [
          { prop: 'justify-content', values: ['center', 'flex-start', 'flex-end'] },
          { prop: 'align-items', values: ['center', 'flex-start', 'flex-end'] }
        ],
        selector: '#pond',
        preCss: 'display: flex;',
        actors: [{ id: 'f1', color: 'emerald', label: 'Emerald' }],
        targetContainerCss: { display: 'flex', justifyContent: 'center', alignItems: 'center' },
        baseActorContainerCss: { display: 'flex' },
        starterCode: '',
        solutionCode: 'justify-content: center;\nalign-items: center;',
        matchMode: 'rect'
      },
      {
        id: 'flex-7',
        title: 'Bottom Spread',
        instructions:
          'The frogs need to cross to the bottom of the pond with equal space around each one. Combine `justify-content` and `align-items`.',
        hints: ['justify-content: space-around;\nalign-items: flex-end;'],
        propertyChips: [
          { prop: 'justify-content', values: ['space-around', 'space-between', 'center'] },
          { prop: 'align-items', values: ['flex-end', 'center', 'flex-start'] }
        ],
        selector: '#pond',
        preCss: 'display: flex;',
        actors: [
          { id: 'f1', color: 'emerald', label: 'Emerald' },
          { id: 'f2', color: 'amber', label: 'Amber' },
          { id: 'f3', color: 'coral', label: 'Coral' }
        ],
        targetContainerCss: { display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end' },
        baseActorContainerCss: { display: 'flex' },
        starterCode: '',
        solutionCode: 'justify-content: space-around;\nalign-items: flex-end;',
        matchMode: 'rect'
      },
      {
        id: 'flex-8',
        title: 'Mirror Flip',
        instructions:
          'The lilypads are on the right side in reverse color order! Use `flex-direction` to flip the horizontal row direction.',
        hints: ['flex-direction: row-reverse;'],
        propertyChips: [
          { prop: 'flex-direction', values: ['row', 'row-reverse', 'column', 'column-reverse'] }
        ],
        selector: '#pond',
        preCss: 'display: flex;',
        actors: [
          { id: 'f1', color: 'emerald', label: 'Emerald' },
          { id: 'f2', color: 'amber', label: 'Amber' },
          { id: 'f3', color: 'coral', label: 'Coral' }
        ],
        targetContainerCss: { display: 'flex', flexDirection: 'row-reverse' },
        baseActorContainerCss: { display: 'flex' },
        starterCode: '',
        solutionCode: 'flex-direction: row-reverse;',
        matchMode: 'rect'
      },
      {
        id: 'flex-9',
        title: 'Vertical Column',
        instructions:
          'Stack the frogs vertically down the left bank of the pond using `flex-direction: column;`.',
        hints: ['flex-direction: column;'],
        propertyChips: [
          { prop: 'flex-direction', values: ['column', 'column-reverse', 'row', 'row-reverse'] }
        ],
        selector: '#pond',
        preCss: 'display: flex;',
        actors: [
          { id: 'f1', color: 'emerald', label: 'Emerald' },
          { id: 'f2', color: 'amber', label: 'Amber' },
          { id: 'f3', color: 'coral', label: 'Coral' }
        ],
        targetContainerCss: { display: 'flex', flexDirection: 'column' },
        baseActorContainerCss: { display: 'flex' },
        starterCode: '',
        solutionCode: 'flex-direction: column;',
        matchMode: 'rect'
      },
      {
        id: 'flex-10',
        title: 'Reversed Vertical Spread',
        instructions:
          'Remember: when `flex-direction` is `column` or `column-reverse`, `justify-content` controls the vertical axis! Reverse the column and spread them from top to bottom.',
        hints: ['flex-direction: column-reverse;\njustify-content: space-between;'],
        propertyChips: [
          { prop: 'flex-direction', values: ['column-reverse', 'column', 'row-reverse'] },
          { prop: 'justify-content', values: ['space-between', 'space-around', 'center'] }
        ],
        selector: '#pond',
        preCss: 'display: flex;',
        actors: [
          { id: 'f1', color: 'emerald', label: 'Emerald' },
          { id: 'f2', color: 'amber', label: 'Amber' },
          { id: 'f3', color: 'coral', label: 'Coral' }
        ],
        targetContainerCss: { display: 'flex', flexDirection: 'column-reverse', justifyContent: 'space-between' },
        baseActorContainerCss: { display: 'flex' },
        starterCode: '',
        solutionCode: 'flex-direction: column-reverse;\njustify-content: space-between;',
        matchMode: 'rect'
      },
      {
        id: 'flex-11',
        title: 'Solo Diver (align-self)',
        instructions:
          'Sometimes only one frog needs to move! Style the `.coral` frog directly using `align-self` to send it down to the bottom lilypad while the others stay at the top.',
        hints: ['align-self: flex-end;'],
        propertyChips: [
          { prop: 'align-self', values: ['flex-start', 'flex-end', 'center', 'auto'] }
        ],
        selector: '.coral',
        preCss: '/* #pond has display: flex; align-items: flex-start; */',
        targetItemKey: 'f3',
        actors: [
          { id: 'f1', color: 'emerald', label: 'Emerald' },
          { id: 'f2', color: 'amber', label: 'Amber' },
          { id: 'f3', color: 'coral', label: 'Coral', targetable: true }
        ],
        targetContainerCss: { display: 'flex', alignItems: 'flex-start', gap: '12px' },
        baseActorContainerCss: { display: 'flex', alignItems: 'flex-start', gap: '12px' },
        targetItemStyles: { f3: { alignSelf: 'flex-end' } },
        starterCode: '',
        solutionCode: 'align-self: flex-end;',
        matchMode: 'rect'
      },
      {
        id: 'flex-12',
        title: 'Multi-Row Wrap & Align Content',
        instructions:
          'Six frogs are cramped on a single row! Enable `flex-wrap: wrap;` and use `align-content: space-between;` to separate the wrapped rows cleanly.',
        hints: ['flex-wrap: wrap;\nalign-content: space-between;'],
        propertyChips: [
          { prop: 'flex-wrap', values: ['wrap', 'nowrap', 'wrap-reverse'] },
          { prop: 'align-content', values: ['space-between', 'space-around', 'center', 'flex-start'] }
        ],
        selector: '#pond',
        preCss: 'display: flex;',
        actors: [
          { id: 'f1', color: 'emerald', label: 'E1' },
          { id: 'f2', color: 'emerald', label: 'E2' },
          { id: 'f3', color: 'emerald', label: 'E3' },
          { id: 'f4', color: 'emerald', label: 'E4' },
          { id: 'f5', color: 'amber', label: 'A1' },
          { id: 'f6', color: 'coral', label: 'C1' }
        ],
        compactActors: true,
        targetContainerCss: { display: 'flex', flexWrap: 'wrap', alignContent: 'space-between', gap: '10px' },
        baseActorContainerCss: { display: 'flex', gap: '10px' },
        starterCode: '',
        solutionCode: 'flex-wrap: wrap;\nalign-content: space-between;',
        matchMode: 'rect'
      }
    ]
  },
  {
    id: 'grid',
    title: 'Grid Garden',
    subtitle: 'Water every carrot plot in your 5×5 garden using live CSS Grid properties.',
    badge: 'CSS GRID',
    accent: '#0EA5E9',
    boardTheme: 'garden',
    levels: [
      {
        id: 'grid-1',
        title: 'Water Column 3',
        instructions:
          'Welcome to Grid Garden! Your garden is divided into a 5×5 CSS Grid. Move the water stream horizontally to column 3 using `grid-column-start`.',
        hints: ['grid-column-start: 3;'],
        propertyChips: [
          { prop: 'grid-column-start', values: ['1', '2', '3', '4', '5'] }
        ],
        selector: '#water',
        preCss: '/* #garden is 5 columns × 5 rows */',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { gridColumnStart: '3' } },
        hazards: [
          { col: 1, row: 1 },
          { col: 2, row: 1 }
        ],
        starterCode: '',
        solutionCode: 'grid-column-start: 3;',
        matchMode: 'rect'
      },
      {
        id: 'grid-2',
        title: 'Right Edge Plot',
        instructions:
          'Use `grid-column-start` to water the thirsty carrots planted at the far right column (`5`).',
        hints: ['grid-column-start: 5;'],
        propertyChips: [
          { prop: 'grid-column-start', values: ['2', '3', '4', '5'] }
        ],
        selector: '#water',
        preCss: '',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { gridColumnStart: '5' } },
        hazards: [
          { col: 1, row: 1 },
          { col: 3, row: 1 }
        ],
        starterCode: '',
        solutionCode: 'grid-column-start: 5;',
        matchMode: 'rect'
      },
      {
        id: 'grid-3',
        title: 'Span Columns With grid-column-end',
        instructions:
          'When `grid-column-start: 1;` is set, add `grid-column-end` to stretch the water stream across columns 1, 2, and 3 (ending at vertical line `4`).',
        hints: ['grid-column-end: 4;'],
        propertyChips: [
          { prop: 'grid-column-end', values: ['2', '3', '4', '5', '6'] }
        ],
        selector: '#water',
        preCss: 'grid-column-start: 1;',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        baseActorItemStyles: { water: { gridColumnStart: '1' } },
        targetItemStyles: { water: { gridColumnStart: '1', gridColumnEnd: '4' } },
        hazards: [
          { col: 4, row: 1 },
          { col: 5, row: 1 }
        ],
        starterCode: '',
        solutionCode: 'grid-column-end: 4;',
        matchMode: 'rect'
      },
      {
        id: 'grid-4',
        title: 'Reverse Column Direction',
        instructions:
          'Starting from `grid-column-start: 5;`, you can water backwards to the left by setting `grid-column-end` to a smaller line number (`2`).',
        hints: ['grid-column-end: 2;'],
        propertyChips: [
          { prop: 'grid-column-end', values: ['1', '2', '3', '4'] }
        ],
        selector: '#water',
        preCss: 'grid-column-start: 5;',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        baseActorItemStyles: { water: { gridColumnStart: '5' } },
        targetItemStyles: { water: { gridColumnStart: '5', gridColumnEnd: '2' } },
        hazards: [
          { col: 1, row: 1 },
          { col: 5, row: 1 }
        ],
        starterCode: '',
        solutionCode: 'grid-column-end: 2;',
        matchMode: 'rect'
      },
      {
        id: 'grid-5',
        title: 'Count From Right (-2)',
        instructions:
          'Negative grid lines count backward from the right edge (`-1` is the far-right border). Stop one column short of the right edge using `grid-column-end: -2;`.',
        hints: ['grid-column-end: -2;'],
        propertyChips: [
          { prop: 'grid-column-end', values: ['-1', '-2', '-3', '-4'] }
        ],
        selector: '#water',
        preCss: 'grid-column-start: 1;',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        baseActorItemStyles: { water: { gridColumnStart: '1' } },
        targetItemStyles: { water: { gridColumnStart: '1', gridColumnEnd: '-2' } },
        hazards: [{ col: 5, row: 1 }],
        starterCode: '',
        solutionCode: 'grid-column-end: -2;',
        matchMode: 'rect'
      },
      {
        id: 'grid-6',
        title: 'Negative Start Line (-3)',
        instructions:
          'You can pass a negative line index to `grid-column-start` as well! Use `-3` to land on the fourth column from the left.',
        hints: ['grid-column-start: -3;'],
        propertyChips: [
          { prop: 'grid-column-start', values: ['-2', '-3', '-4', '-5'] }
        ],
        selector: '#water',
        preCss: '',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { gridColumnStart: '-3' } },
        hazards: [
          { col: 1, row: 1 },
          { col: 5, row: 1 }
        ],
        starterCode: '',
        solutionCode: 'grid-column-start: -3;',
        matchMode: 'rect'
      },
      {
        id: 'grid-7',
        title: 'Span Keyword Width',
        instructions:
          'Instead of calculating exact line numbers, use the `span` keyword (`grid-column-end: span 2;`) to stretch across 2 columns from `grid-column-start: 2;`.',
        hints: ['grid-column-end: span 2;'],
        propertyChips: [
          { prop: 'grid-column-end', values: ['span 1', 'span 2', 'span 3', 'span 4'] }
        ],
        selector: '#water',
        preCss: 'grid-column-start: 2;',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        baseActorItemStyles: { water: { gridColumnStart: '2' } },
        targetItemStyles: { water: { gridColumnStart: '2', gridColumnEnd: 'span 2' } },
        hazards: [
          { col: 1, row: 1 },
          { col: 4, row: 1 }
        ],
        starterCode: '',
        solutionCode: 'grid-column-end: span 2;',
        matchMode: 'rect'
      },
      {
        id: 'grid-8',
        title: 'Span Back From End',
        instructions:
          '`span` works on `grid-column-start` too! Given `grid-column-end: 6;`, span 3 columns leftward to water columns 3, 4, and 5.',
        hints: ['grid-column-start: span 3;'],
        propertyChips: [
          { prop: 'grid-column-start', values: ['span 2', 'span 3', 'span 4'] }
        ],
        selector: '#water',
        preCss: 'grid-column-end: 6;',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        baseActorItemStyles: { water: { gridColumnEnd: '6' } },
        targetItemStyles: { water: { gridColumnStart: 'span 3', gridColumnEnd: '6' } },
        hazards: [
          { col: 1, row: 1 },
          { col: 2, row: 1 }
        ],
        starterCode: '',
        solutionCode: 'grid-column-start: span 3;',
        matchMode: 'rect'
      },
      {
        id: 'grid-9',
        title: 'grid-column Shorthand',
        instructions:
          'Combine `grid-column-start` and `grid-column-end` on a single line with a slash (`/`) using `grid-column`. Water from line `4` to line `6`.',
        hints: ['grid-column: 4 / 6;'],
        propertyChips: [
          { prop: 'grid-column', values: ['2 / 5', '3 / 6', '4 / 6', '1 / 4'] }
        ],
        selector: '#water',
        preCss: '',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { gridColumn: '4 / 6' } },
        hazards: [
          { col: 1, row: 1 },
          { col: 3, row: 1 }
        ],
        starterCode: '',
        solutionCode: 'grid-column: 4 / 6;',
        matchMode: 'rect'
      },
      {
        id: 'grid-10',
        title: 'grid-column With span',
        instructions:
          '`grid-column` also accepts `span` on the right of the slash! Start at column line `2` and span 3 columns (`2 / span 3`).',
        hints: ['grid-column: 2 / span 3;'],
        propertyChips: [
          { prop: 'grid-column', values: ['2 / span 3', '1 / span 3', '3 / span 2'] }
        ],
        selector: '#water',
        preCss: '',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { gridColumn: '2 / span 3' } },
        hazards: [
          { col: 1, row: 1 },
          { col: 5, row: 1 }
        ],
        starterCode: '',
        solutionCode: 'grid-column: 2 / span 3;',
        matchMode: 'rect'
      },
      {
        id: 'grid-11',
        title: 'Row Positioning (grid-row-start)',
        instructions:
          'Now let us move vertically down the garden! Use `grid-row-start` to bring water down to row 3.',
        hints: ['grid-row-start: 3;'],
        propertyChips: [
          { prop: 'grid-row-start', values: ['2', '3', '4', '5'] }
        ],
        selector: '#water',
        preCss: '',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { gridRowStart: '3' } },
        hazards: [
          { col: 1, row: 1 },
          { col: 1, row: 2 }
        ],
        starterCode: '',
        solutionCode: 'grid-row-start: 3;',
        matchMode: 'rect'
      },
      {
        id: 'grid-12',
        title: 'Vertical Span With grid-row',
        instructions:
          'Just like `grid-column`, `grid-row` is shorthand for vertical start and end lines. Water column 1 from row line `3` to row line `6`.',
        hints: ['grid-row: 3 / 6;'],
        propertyChips: [
          { prop: 'grid-row', values: ['2 / 5', '3 / 6', '1 / 4', '4 / 6'] }
        ],
        selector: '#water',
        preCss: '',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { gridRow: '3 / 6' } },
        hazards: [
          { col: 1, row: 1 },
          { col: 1, row: 2 }
        ],
        starterCode: '',
        solutionCode: 'grid-row: 3 / 6;',
        matchMode: 'rect'
      },
      {
        id: 'grid-13',
        title: 'Target Coordinates (Col & Row)',
        instructions:
          'Combine both `grid-column` and `grid-row` together to water the lone carrot tucked in column `2`, row `5`.',
        hints: ['grid-column: 2;\ngrid-row: 5;'],
        propertyChips: [
          { prop: 'grid-column', values: ['2', '3', '4'] },
          { prop: 'grid-row', values: ['3', '4', '5'] }
        ],
        selector: '#water',
        preCss: '',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { gridColumn: '2', gridRow: '5' } },
        hazards: [
          { col: 1, row: 5 },
          { col: 3, row: 5 }
        ],
        starterCode: '',
        solutionCode: 'grid-column: 2;\ngrid-row: 5;',
        matchMode: 'rect'
      },
      {
        id: 'grid-14',
        title: 'Right Garden Greenhouse',
        instructions:
          'Water columns 2 through 5 across all 5 rows (`grid-column: 2 / 6;` and `grid-row: 1 / 6;`) while keeping column 1 dry.',
        hints: ['grid-column: 2 / 6;\ngrid-row: 1 / 6;'],
        propertyChips: [
          { prop: 'grid-column', values: ['2 / 6', '2 / 5', '3 / 6'] },
          { prop: 'grid-row', values: ['1 / 6', '1 / 5', '2 / 6'] }
        ],
        selector: '#water',
        preCss: '',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { gridColumn: '2 / 6', gridRow: '1 / 6' } },
        hazards: [
          { col: 1, row: 2 },
          { col: 1, row: 4 }
        ],
        starterCode: '',
        solutionCode: 'grid-column: 2 / 6;\ngrid-row: 1 / 6;',
        matchMode: 'rect'
      },
      {
        id: 'grid-15',
        title: 'grid-area Four-Line Shorthand',
        instructions:
          '`grid-area` packs 4 lines into one property in clockwise-ish order: `row-start / col-start / row-end / col-end`. Water the upper-right patch (`1 / 2 / 4 / 6`).',
        hints: ['grid-area: 1 / 2 / 4 / 6;'],
        propertyChips: [
          { prop: 'grid-area', values: ['1 / 2 / 4 / 6', '2 / 1 / 4 / 5', '1 / 2 / 5 / 6'] }
        ],
        selector: '#water',
        preCss: '',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { gridArea: '1 / 2 / 4 / 6' } },
        hazards: [
          { col: 1, row: 2 },
          { col: 3, row: 5 }
        ],
        starterCode: '',
        solutionCode: 'grid-area: 1 / 2 / 4 / 6;',
        matchMode: 'rect'
      },
      {
        id: 'grid-16',
        title: 'Center Oasis With grid-area',
        instructions:
          'Use `grid-area` to hydrate the inner 3×3 carrot bed (`2 / 2 / 5 / 5`) surrounded on all four sides by dry border beds.',
        hints: ['grid-area: 2 / 2 / 5 / 5;'],
        propertyChips: [
          { prop: 'grid-area', values: ['2 / 2 / 5 / 5', '2 / 2 / 4 / 4', '1 / 2 / 5 / 5'] }
        ],
        selector: '#water',
        preCss: '',
        targetItemKey: 'water',
        actors: [{ id: 'water', color: 'water', label: 'Water', targetable: true }],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { gridArea: '2 / 2 / 5 / 5' } },
        hazards: [
          { col: 1, row: 1 },
          { col: 5, row: 1 },
          { col: 1, row: 5 },
          { col: 5, row: 5 }
        ],
        starterCode: '',
        solutionCode: 'grid-area: 2 / 2 / 5 / 5;',
        matchMode: 'rect'
      },
      {
        id: 'grid-17',
        title: 'Reorder Grid Flow (order)',
        instructions:
          'Grid items without explicit coordinates flow automatically in source order (`0` by default). Set `order: 5;` on `#water` so it flows past the 4 weeds to column 5!',
        hints: ['order: 5;'],
        propertyChips: [
          { prop: 'order', values: ['-1', '0', '1', '5'] }
        ],
        selector: '#water',
        preCss: '/* Weeds have default order: 0; */',
        targetItemKey: 'water',
        actors: [
          { id: 'water', color: 'water', label: 'Water', targetable: true },
          { id: 'w1', color: 'weed', label: 'Weed' },
          { id: 'w2', color: 'weed', label: 'Weed' },
          { id: 'w3', color: 'weed', label: 'Weed' },
          { id: 'w4', color: 'weed', label: 'Weed' }
        ],
        targetContainerCss: { ...GARDEN_BASE_CSS },
        baseActorContainerCss: { ...GARDEN_BASE_CSS },
        targetItemStyles: { water: { order: '5' } },
        starterCode: '',
        solutionCode: 'order: 5;',
        matchMode: 'rect'
      },
      {
        id: 'grid-18',
        title: 'Define Tracks: grid-template-columns',
        instructions:
          'Now style `#garden` directly! Right now it only has 1 column, so all 5 beds stack vertically. Set `grid-template-columns` to 5 equal `20%` columns (e.g. `repeat(5, 20%)`).',
        hints: ['grid-template-columns: repeat(5, 20%);'],
        propertyChips: [
          {
            prop: 'grid-template-columns',
            values: ['repeat(5, 20%)', '20% 20% 20% 20% 20%', 'repeat(5, 1fr)']
          }
        ],
        selector: '#garden',
        showGridLines: false,
        preCss: 'display: grid;\ngrid-template-rows: 20% 20% 20% 20% 20%;',
        actors: [
          { id: 'b1', color: 'water', label: '1' },
          { id: 'b2', color: 'weed', label: '2' },
          { id: 'b3', color: 'water', label: '3' },
          { id: 'b4', color: 'weed', label: '4' },
          { id: 'b5', color: 'water', label: '5' }
        ],
        targetContainerCss: {
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 20%)',
          gridTemplateRows: '20% 20% 20% 20% 20%'
        },
        baseActorContainerCss: {
          display: 'grid',
          gridTemplateRows: '20% 20% 20% 20% 20%'
        },
        starterCode: '',
        solutionCode: 'grid-template-columns: repeat(5, 20%);',
        matchMode: 'rect'
      },
      {
        id: 'grid-19',
        title: 'Fractional Widths With fr Units',
        instructions:
          'Distribute remaining space proportionally using fractional (`fr`) units. Split `#garden` into a narrow water channel and a 4× wider dry weed bed (`1fr 4fr`).',
        hints: ['grid-template-columns: 1fr 4fr;'],
        propertyChips: [
          { prop: 'grid-template-columns', values: ['1fr 4fr', '1fr 5fr', '20% 80%', '1fr 1fr'] }
        ],
        selector: '#garden',
        showGridLines: false,
        preCss: 'display: grid;\ngrid-template-rows: 100%;',
        actors: [
          { id: 'c1', color: 'water', label: '1fr' },
          { id: 'c2', color: 'weed', label: '4fr' }
        ],
        targetContainerCss: {
          display: 'grid',
          gridTemplateColumns: '1fr 4fr',
          gridTemplateRows: '100%'
        },
        baseActorContainerCss: {
          display: 'grid',
          gridTemplateRows: '100%'
        },
        starterCode: '',
        solutionCode: 'grid-template-columns: 1fr 4fr;',
        matchMode: 'rect'
      },
      {
        id: 'grid-20',
        title: 'Master Shorthand: grid-template',
        instructions:
          '`grid-template` sets rows and columns together separated by `/` (`rows / columns`). Divide `#garden` into `60% 40%` rows and `25% 75%` columns to irrigate the diagonally paired carrot beds!',
        hints: ['grid-template: 60% 40% / 25% 75%;'],
        propertyChips: [
          {
            prop: 'grid-template',
            values: ['60% 40% / 25% 75%', '50% 50% / 50% 50%', '40% 60% / 25% 75%']
          }
        ],
        selector: '#garden',
        showGridLines: false,
        preCss: 'display: grid;',
        actors: [
          { id: 'p1', color: 'weed', label: '25% × 60%' },
          { id: 'p2', color: 'water', label: '75% × 60%' },
          { id: 'p3', color: 'water', label: '25% × 40%' },
          { id: 'p4', color: 'weed', label: '75% × 40%' }
        ],
        targetContainerCss: {
          display: 'grid',
          gridTemplate: '60% 40% / 25% 75%'
        },
        baseActorContainerCss: {
          display: 'grid'
        },
        starterCode: '',
        solutionCode: 'grid-template: 60% 40% / 25% 75%;',
        matchMode: 'rect'
      }
    ]
  }
];

export function parseCssDeclarationsToStyle(rawCss = '') {
  const cleaned = String(rawCss || '').replace(/\/\*[\s\S]*?\*\//g, '');
  const styleObj = {};
  const chunks = cleaned.split(';');

  for (const chunk of chunks) {
    const colonIdx = chunk.indexOf(':');
    if (colonIdx === -1) continue;
    const rawProp = chunk.slice(0, colonIdx).trim().toLowerCase();
    const rawVal = chunk.slice(colonIdx + 1).trim();
    if (!rawProp || !rawVal) continue;
    if (!/^[a-z-]+$/.test(rawProp)) continue;
    if (/[<>]|expression\s*\(|url\s*\(|javascript:/i.test(rawVal)) continue;

    const camelProp = rawProp.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
    styleObj[camelProp] = rawVal;
  }

  return styleObj;
}
