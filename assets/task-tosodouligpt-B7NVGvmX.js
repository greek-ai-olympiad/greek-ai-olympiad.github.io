const e=`target: Goal
targetInstruction: An adapter with which TosodoulikoGPT picks the right option in every question.
privateNote: The private level is graded after the contest.
err:
  object: 'The adapter must be an object {"<block>.<slot>": {"A": ..., "B": ...}}.'
  slot: 'Unknown slot "{name}": allowed are 0.attn … 5.attn and 0.proj … 5.proj.'
  shape: '"{name}": A must be [in × r] and B [r × out], with r from 1 to 16, as base64 float16.'
  budget: '{total} parameters: over the budget of {budget}.'
budget: 'Valid submission: {total} of {budget} parameters ✓'
hidden: The private level's {n} questions are not published. They are invented words, made like the worked examples of the previous level.
page: Page
questionsTotal: '{count} questions'
solver:
  label: 'Solve:'
  you: by hand
  released: with TosodoulikoGPT
  yours: with your submission
  noAdapter: Submit a submission.json in Submissions first.
  notGraded: To see your submission's answers, grade it in Submissions. The model is downloaded then, once.
play:
  start: Click the option you think is right.
  you: 'By hand: {right} right out of {n} (you answered {n} of the {total}).'
  released: 'With TosodoulikoGPT: {right} right out of {n} ({pct}%).'
  yours: 'With your submission: {right} right out of {n} ({pct}%).'
  reset: Start over
probs:
  computing: 'The model is answering… {done} of {n}'
  error: The model could not run in this browser.
  legend: 'Green: the right one. Outlined: the model''s pick. The percentage: how likely it finds it.'
  right: right
  wrong: wrong
`;export{e as default};
