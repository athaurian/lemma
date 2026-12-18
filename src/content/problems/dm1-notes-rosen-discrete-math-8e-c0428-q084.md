---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q084"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 6
question_label: "6.2 Exercise 6"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q084.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 449)"
rubric_files: []
has_diagram: false
---

## Problem

There are six professors teaching the introductory discrete mathematics class at a university. The same final exam is given by all six professors. If the lowest possible score on the final is 0 and the highest possible score is 100, how many students must there be to guarantee that there are two students with the same professor who earned the same final examination score?

## Hint

The boxes are the pairs (professor, score).

## Solution

There are $6$ professors and $101$ possible scores ($0$ through $100$), hence $6 \cdot 101 = 606$ combinations. By the pigeonhole principle, $\boxed{607}$ students guarantee two with the same professor and the same score.
