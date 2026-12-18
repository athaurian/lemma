---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q57"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 57
question_label: "Exercise 57"
points: null
language: "en"
topics:
  - "functions-and-sequences"
proposed_topics:
  - "equivalence-relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q57.py"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: example
    label: Example 2
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 672

---

## Problem

Consider the equivalence relation from Example 2, namely, $R = \{(x, y) \mid x - y \text{ is an integer}\}$.

a) What is the equivalence class of 1 for this equivalence relation?

b) What is the equivalence class of $1/2$ for this equivalence relation?

## Hint

The class of $a$ is the set of real numbers $x$ with $x - a \in \mathbb{Z}$, that is, $x = a + k$ for some integer $k$. So each class is a shifted copy of $\mathbb{Z}$.

## Solution

a) $[1] = \{x \in \mathbb{R} \mid x - 1 \in \mathbb{Z}\} = \boxed{\mathbb{Z}}$, the set of all integers.

b) $[1/2] = \{x \in \mathbb{R} \mid x - 1/2 \in \mathbb{Z}\} = \boxed{\left\{\ldots, -\frac{3}{2}, -\frac{1}{2}, \frac{1}{2}, \frac{3}{2}, \ldots\right\}}$, the set of half-integers.
