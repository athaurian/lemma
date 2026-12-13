---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q171"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 45
question_label: "45"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q171.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

45. Let $g(x) = \lfloor x \rfloor$. Find

a) $g^{-1}(\{0\})$. $\quad$ b) $g^{-1}(\{-1, 0, 1\})$. $\quad$ c) $g^{-1}(\{x \mid 0 < x < 1\})$.

## Hint

$\lfloor x \rfloor = k$ exactly when $k \le x < k + 1$. For (c), no real number has floor strictly between 0 and 1.

## Solution

a) $\lfloor x \rfloor = 0 \iff 0 \le x < 1$: $g^{-1}(\{0\}) = \boxed{[0, 1)}$.

b) $\lfloor x \rfloor \in \{-1, 0, 1\} \iff -1 \le x < 2$: $g^{-1}(\{-1, 0, 1\}) = \boxed{[-1, 2)}$.

c) There is no integer $k$ with $0 < k < 1$, so $g^{-1}(\{x \mid 0 < x < 1\}) = \boxed{\emptyset}$.
