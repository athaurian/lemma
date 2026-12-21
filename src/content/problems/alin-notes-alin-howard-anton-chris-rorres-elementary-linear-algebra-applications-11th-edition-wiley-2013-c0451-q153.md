---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q153.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-14, find the dimension $n$ of the solution space $W$ of $A\mathbf{x} = 0$, and then construct an isomorphism between $W$ and $\mathbb{R}^n$.

14. $A = \begin{bmatrix} 1 & 0 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 1 \end{bmatrix}$

## Hint

The first two rows are equal and so are the last two, so the rank is $2$. Then $\dim W = 4 - 2$.

## Solution

The rows are two copies of $(1,0,1,0)$ and two copies of $(0,1,0,1)$, which are independent, so $\operatorname{rank}(A) = 2$ and $\dim W = 4 - 2 = 2$. Thus $n = 2$.

The solution space is
$$W = \{(x_1, x_2, x_3, x_4) : x_1 + x_3 = 0,\ x_2 + x_4 = 0\} = \{(s, t, -s, -t) : s, t \in \mathbb{R}\}.$$
An isomorphism $W \to \mathbb{R}^2$ is $(s, t, -s, -t) \mapsto (s, t)$, with inverse $(s, t) \mapsto (s, t, -s, -t)$. It is linear, one-to-one and onto.
