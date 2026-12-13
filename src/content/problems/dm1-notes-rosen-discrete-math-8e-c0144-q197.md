---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q197"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 71
question_label: "71"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q197.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

71. Find the inverse function of $f(x) = x^3 + 1$.

## Hint

Solve $y = x^3 + 1$ for $x$. Check that the result really inverts $f$.

## Solution

From $y = x^3 + 1$ we get $x^3 = y - 1$, hence $x = \sqrt[3]{y - 1}$.

So $f^{-1}(y) = \boxed{\sqrt[3]{y - 1}}$. Check: $f^{-1}(f(x)) = \sqrt[3]{(x^3 + 1) - 1} = x$ and $f(f^{-1}(y)) = (\sqrt[3]{y-1})^3 + 1 = y$.
