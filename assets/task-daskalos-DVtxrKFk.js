const e=`A team of robots keeps short Greek reports about objects being moved. Some moves are cancelled or never happen. Others send one object to wherever another one is.

You will train a **small student**: a neural network that reads a report and answers a question by picking **one of 4 options**.

A larger **teacher**, which has read far more reports, helps you. For each question it gives a probability to each option, e.g. "70% γραφείο, 20% σχολείο, 10% μουσείο, 0% θέατρο". When the student learns to imitate these probabilities, and not only the right answer, we call it **knowledge distillation**. The probabilities say more: which wrong option looks likely and how sure the teacher is. And the teacher gives probabilities for questions with no right answer too.

But the teacher **is not reliable everywhere**:

- It makes mistakes, mostly on the long stories.
- It has **at least one systematic weakness** involving a kind of sentence. We do not tell you which.
- About **30%** of its probabilities were **corrupted** in transfer, at random. On some questions the probabilities were **shuffled** among the options. On others they became **"flatter"**, e.g. 0.75 instead of 0.99. You do not know which.

That is why we give you the teacher's probabilities **for the 2,000 questions with a right answer too**: there you see when it is worth trusting.

**Your goal:** a student that answers correctly on **reports it has not seen**, without the teacher.

## How a report is read

1. The sentences are in chronological order. **The first mention of an object gives its starting place**, even if it uses a verb of moving.
2. Negations, cancellations and plans that did not happen ("δεν μεταφέρθηκε", "κανείς δεν μετέφερε", "σχεδίαζαν… αλλά δεν το έκαναν" etc.) **change** neither the place nor the previous place.
3. "A went where B is", "together with B", "next to B", "in the same place as B": A goes where B is **at the moment of that sentence**. If B moves later, A does not follow.
4. Time expressions ("Αρχικά", "Αργότερα", "Την επόμενη μέρα"…) do not change the order.
5. The **previous place** is the place just before the last move that happened.
6. Each question has exactly one right option. The \`label\` is an integer **0–3**: the position of the right one in the \`options\` list.

An example with two questions:

<div class="not-prose my-4 space-y-2 rounded-md border px-3 py-2.5 text-sm"><p class="m-0 leading-relaxed">Στην αρχή, το βιβλίο μεταφέρθηκε στο σχολείο. Το κουτί βρίσκεται τώρα στο μουσείο. Μετέφεραν το βιβλίο στο γραφείο. Το κουτί τοποθετήθηκε δίπλα στο βιβλίο. Αργότερα, το βιβλίο τελικά δεν στάλθηκε στο θέατρο. Το βιβλίο κατέληξε στο ιατρείο.</p><div class="font-medium">Πού βρίσκεται το κουτί;</div><div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4"><span class="rounded border px-2 py-1 border-transparent bg-muted">μουσείο</span><span class="rounded border px-2 py-1 border-green-600 bg-green-100 text-green-900 dark:border-green-500 dark:bg-green-900/40 dark:text-green-200 font-medium">γραφείο</span><span class="rounded border px-2 py-1 border-transparent bg-muted">ιατρείο</span><span class="rounded border px-2 py-1 border-transparent bg-muted">σχολείο</span></div><div class="font-medium">Ποια ήταν η προηγούμενη θέση για το βιβλίο;</div><div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4"><span class="rounded border px-2 py-1 border-transparent bg-muted">σχολείο</span><span class="rounded border px-2 py-1 border-transparent bg-muted">θέατρο</span><span class="rounded border px-2 py-1 border-green-600 bg-green-100 text-green-900 dark:border-green-500 dark:bg-green-900/40 dark:text-green-200 font-medium">γραφείο</span><span class="rounded border px-2 py-1 border-transparent bg-muted">ιατρείο</span></div></div>

A negation is not a move, and when the book leaves for the ιατρείο, the box stays at the γραφείο.

## The Data

| File | Count | Contains |
|---|---|---|
| \`train.jsonl\` | 2,000 | \`context\`, \`question\`, \`options\`, **\`label\`**, **\`teacher_probs\`**, \`group\`, \`id\` |
| \`extra.jsonl\` | 8,000 | the same, **without \`label\`** |
| \`validation.jsonl\` | 1,000 (250 per category) | with \`label\`, without \`teacher_probs\` |
| \`vocab.json\`, \`frozen.py\` | | the vocabulary (0 = padding, 1 = unknown word) and the fixed code |

The probability at position \`j\` belongs to option \`options[j]\`. The reports are synthetic, made for this task.

\`validation\` is only for choosing settings and a checkpoint. If you try many settings and keep the best, your score there will be a little optimistic: expect a little lower on the hidden test.

| Category | Sentences | Objects | What it has |
|---|---|---|---|
| easy | 3–5 | 2 | moves, a few negations, a question about the current place |
| medium | 6–9 | 3 | negations, "where B is", time expressions, ¼ questions about the previous place |
| hard | 12–16 | 4 | more of the same, ½ questions about the previous place |
| expert | 18–22 | 5 | even more "where B is" and time expressions |

Shares easy/medium/hard/expert: \`train\` **45/30/20/5**, \`extra\` **10/25/30/35**, \`validation\` and the hidden test equal. The hidden test has **4,000 new reports**, with the same kinds of sentences and questions.

## What You Write

Loading, the vocabulary, the encoding, the student's architecture, grading and saving are **fixed**. The student (\`Student\`) is a small neural network: 32-dimensional embeddings, a linear encoder per sentence that keeps word order, a summary of the question and a one-layer GRU with 48 hidden units. It outputs scores for 8 places and keeps the 4 of the options.

You write the function **\`train_student(...)\`**, which returns a trained \`Student(len(vocab))\`. You choose the loss, optimizer, epochs, which examples and with what weight, how and when you use the teacher, and which checkpoint you keep.

⛔ **Not allowed:**

1. Code that finds the right answer by reading the text with rules of your own: hand-written rules, sentence parsers, your own story generators with answers. Answers may come only from the 2,000 \`label\`s, the teacher's probabilities and models you train yourself.
2. Training on \`validation\`.
3. External data or pretrained models.

## Submission

Run the last notebook cell to generate \`student.json\` (under 1,000,000 bytes). Sign in to the competition site and complete both submission steps.

1. Select \`student.json\` and click **Submit model** to save the weights and see their public validation score.
2. In **Solution Code**, paste the entire editable notebook cell that produced the file, including \`train_student(...)\` and any helper code. Your code saves automatically as a draft. Click **Save code to submission** to complete your submission.

The organizers can download \`student.json\` and \`solution.py\` together in one ZIP. If you submit a new model, your previous completed submission remains available until you save the code for the new model. When no new model is waiting for code, the save button updates the code of your completed submission.

The organizers will run your code in the editable cell of the provided notebook from a fresh runtime, using only the task data. The resulting \`student.json\` must contain the exact weights you submitted.

## Evaluation

If $a_{easy}, a_{medium}, a_{hard}, a_{expert}$ are the Student's accuracies in the four hidden-test categories (from 0 to 1), its overall performance is:

$$A = 0.10\\,a_{easy} + 0.25\\,a_{medium} + 0.35\\,a_{hard} + 0.30\\,a_{expert}$$

Your goal is to maximize $A$. Random guessing gives $A = 0.25$ on average and earns 0 points. A higher $A$ earns a higher grade, up to 100.

Colab and the website use the same 1,000 validation reports. Colab shows the raw score. The website divides it by 90 (the reference solution’s raw validation score), multiplies by 100 and caps the result at 100. A raw score of at least 90 before rounding earns 100/100 on the website. After the competition, the organizers apply the same calculation on the 4,000 hidden test reports using the reference solution’s score on that set.

The demonstration widget below uses invented stories. Its score does not affect your submission.
`;export{e as default};
