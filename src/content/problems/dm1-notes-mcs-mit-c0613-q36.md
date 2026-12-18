---
id: "dm1-notes-mcs-mit-c0613-q36"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 36
question_label: "14.36"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 659)"
has_diagram: false
---

## Problem

Give an example of a pair of strictly increasing total functions, $f: \mathbb{N}^+ \to \mathbb{N}^+$ and $g: \mathbb{N}^+ \to \mathbb{N}^+$, that satisfy $f \sim g$ but not $3^f = O(3^g)$.

## Hint

$3^f/3^g = 3^{f-g}$, so the ratio is bounded exactly when $f-g$ is bounded above. Choose $f$ and $g$ whose difference grows while their ratio goes to 1.

## Solution

Take $f(n) = \boxed{n^2 + n}$ and $g(n) = \boxed{n^2}$. Both are strictly increasing functions $\mathbb{N}^+ \to \mathbb{N}^+$, and

$$\frac{f(n)}{g(n)} = 1 + \frac1n \to 1,$$

so $f \sim g$. But

$$\frac{3^{f(n)}}{3^{g(n)}} = 3^{f(n)-g(n)} = 3^{n} \to \infty,$$

so $3^f \ne O(3^g)$.
