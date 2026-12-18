---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q38"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 38
question_label: "38"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0622-q34
---

## Problem

38. Find the relations $R_i^2$ for $i = 1, 2, 3, 4, 5, 6$.

(Here $R_1, \dots, R_6$ are the relations on $\mathbb{R}$ defined in Exercise 34 and $R_i^2 = R_i \circ R_i$.)

## Hint

Reuse the composites $R_i \circ R_i$ computed in Exercise 36 where available, and compute the remaining ones directly.

## Solution

$$\boxed{R_1^2 = R_1, \quad R_2^2 = R_2, \quad R_3^2 = R_3, \quad R_4^2 = R_4, \quad R_5^2 = R_5, \quad R_6^2 = \mathbb{R}^2}.$$

- $R_1^2 = R_1$ and $R_3^2 = R_3$ were computed in Exercise 36 a) and h).
- $R_2^2 = R_2$ and $R_4^2 = R_4$ (in Exercise 37 b) for $R_2$): $a \geq b \geq c$ iff $a \geq c$ is satisfiable with $b = c$, and similarly for $\leq$.
- $R_5^2 = R_5$: $a = b = c$ iff $a = c$.
- $R_6^2 = \mathbb{R}^2$: for any $(a, c)$ choose $b$ different from both (possible since $\mathbb{R}$ is infinite), as in Exercise 37 h).
