const n=`hint:
  task1: Points in the plane (x, y).
  task2: Objects with 40 measurements each.
  task3: Points in 4 dimensions, with noise.
  task4: Passenger trips, from 5 types of passenger.
manual:
  xAxis: 'x axis:'
  yAxis: 'y axis:'
  hidden: '{n} rows are not shown (an empty value on an axis).'
  steps: 'Select a group, then circle points or click one.'
  group: Group {n}
  newGroup: + new group
  removeGroup: Remove group {n}
  clearGroup: Clear group {n}
  undo: Undo
  assignRest: All the rest ({n})
  left: '{n} of {total} rows still have no group.'
  complete: 'All {total} rows have a group.'
  loading: Loading the data…
  failed: The data could not be loaded.
check:
  go: See how I did
  running: Grading…
  score: 'On this part: {score}/100'
  later: This part is graded after the contest.
  failed: It could not be graded.
  hint: A trial grade, for you alone. Submitting is separate.`;export{n as default};
