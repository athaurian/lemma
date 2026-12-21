---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q152.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-14, find the dimension $n$ of the solution space $W$ of $A\mathbf{x} = 0$, and then construct an isomorphism between $W$ and $\mathbb{R}^n$.

13. $A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 2 & 2 & 2 & 2 \\ 3 & 3 & 3 & 3 \end{bmatrix}$

## Hint

All three rows are multiples of $(1,1,1,1)$, so $A$ has rank $1$. Then $\dim W = 4 - \operatorname{rank}(A)$.

## Solution

The rows of $A$ are $1$, $2$ and $3$ times $(1,1,1,1)$, so $\operatorname{rank}(A) = 1$. By rank-nullity, $\dim W = 4 - 1 = 3$, that is, $n = 3$.

The solution space is $W = \{(x_1, x_2, x_3, x_4) : x_1 + x_2 + x_3 + x_4 = 0\}$. An isomorphism $W \to \mathbb{R}^3$ is
$$(x_1, x_2, x_3, x_4) \mapsto (x_1, x_2, x_3),$$
with inverse $(s, t, u) \mapsto (s, t, u, -s - t - u)$. The map is linear, one-to-one (the fourth coordinate is determined by the others) and onto, so it is an isomorphism.
