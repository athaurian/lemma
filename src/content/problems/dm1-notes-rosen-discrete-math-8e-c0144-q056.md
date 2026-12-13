---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q056"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 5
question_label: "5"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 167)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. Assume that $A$ is a subset of some underlying universal set $U$. Prove the complementation law in Table 1 by showing that $\overline{\overline{A}} = A$.

## Hint

Use the definition of complement: for $x \in U$, $x \in \overline{X}$ exactly when $x \notin X$.

## Solution

For every $x \in U$:
$x \in \overline{\overline{A}} \iff x \notin \overline{A} \iff \text{not } (x \notin A) \iff x \in A$.
Since the two sets have the same elements, $\overline{\overline{A}} = A$.
