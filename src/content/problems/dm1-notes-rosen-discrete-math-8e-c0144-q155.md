---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q155"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 29
question_label: "29"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

29. Show that the function $f(x) = |x|$ from the set of real numbers to the set of nonnegative real numbers is not invertible, but if the domain is restricted to the set of nonnegative real numbers, the resulting function is invertible.

## Hint

$|x|$ is not one-to-one on $\mathbb{R}$: find two inputs with the same output. On $[0, \infty)$ what does $|x|$ simplify to?

## Solution

$f : \mathbb{R} \to [0, \infty)$, $f(x) = |x|$, is onto but not one-to-one: $f(1) = f(-1) = 1$. Hence it is not invertible.

If the domain is restricted to $[0, \infty)$, then $|x| = x$, the identity on $[0, \infty)$, which is a bijection from $[0, \infty)$ to itself, hence invertible (its inverse is itself).
