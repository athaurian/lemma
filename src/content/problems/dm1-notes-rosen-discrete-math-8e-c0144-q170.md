---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q170"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 44
question_label: "44"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q170.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

44. Let $f$ be the function from $\mathbb{R}$ to $\mathbb{R}$ defined by $f(x) = x^2$. Find

a) $f^{-1}(\{1\})$. $\quad$ b) $f^{-1}(\{x \mid 0 < x < 1\})$. $\quad$ c) $f^{-1}(\{x \mid x > 4\})$.

## Hint

$f^{-1}(S)$ (inverse image) is the set of inputs whose image lies in $S$: here solve $x^2 \in S$. Note $f$ is not one-to-one, so inverse images can be unions of intervals.

## Solution

a) $x^2 = 1$ gives $x = \pm 1$: $f^{-1}(\{1\}) = \boxed{\{-1, 1\}}$.

b) $0 < x^2 < 1$ means $0 < |x| < 1$: $f^{-1}(\{x \mid 0 < x < 1\}) = \boxed{(-1, 0) \cup (0, 1)}$.

c) $x^2 > 4$ means $|x| > 2$: $f^{-1}(\{x \mid x > 4\}) = \boxed{(-\infty, -2) \cup (2, \infty)}$.
