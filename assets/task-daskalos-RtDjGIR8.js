const e=`target: Goal
targetInstruction: A student that answers correctly on reports it has not seen.
upload: Load student.json
loaded: 'Loaded "{name}" ({kb} KB)'
ok: Valid file
errSize: 'The file is {kb} KB: the limit is {max} KB.'
errNotJson: This is not a valid student.json produced by the notebook.
teacherRight: The teacher answered correctly.
teacherWrong: 'The teacher answered "{answer}": wrong.'
play:
  title: Solve by hand
  counter: '{at} of {total}'
  tally: 'Right out of {n}: you {you}, the teacher {teacher}.'
widgetTitle: Try it yourself
widgetNote: Illustrative stories only; this simulation does not affect your submission.
widgetOpen: Open in a full page
`;export{e as default};
