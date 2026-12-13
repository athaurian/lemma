---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q162"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 36
question_label: "36"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

36. If $f$ and $f \circ g$ are one-to-one, does it follow that $g$ is one-to-one? Justify your answer.

## Hint

Yes: if $g(x) = g(y)$, apply $f$ to both sides and use that $f \circ g$ is one-to-one.

## Solution

Yes. Suppose $g(x) = g(y)$. Then $f(g(x)) = f(g(y))$, i.e. $(f \circ g)(x) = (f \circ g)(y)$. Since $f \circ g$ is one-to-one, $x = y$. Hence $g$ is one-to-one.

(Note that $f$ being one-to-one is not even needed, only $f \circ g$.)
