---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q83.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

17. Let $T : P_2 \to \mathbb{R}^3$ be the evaluation transformation at the sequence of points $-1, 0, 1$. Find
(a) $T(x^2)$
(b) $\ker(T)$
(c) $R(T)$

## Hint

$T(p) = (p(-1), p(0), p(1))$. A polynomial of degree at most $2$ with three distinct roots is the zero polynomial.

## Solution

(a) $T(x^2) = ((-1)^2, 0^2, 1^2) = (1, 0, 1)$.

(b) $T(a_0 + a_1 x + a_2 x^2) = (a_0 - a_1 + a_2, a_0, a_0 + a_1 + a_2)$. Setting this equal to $(0,0,0)$ gives $a_0 = 0$, then $a_2 = a_1$ and $a_2 = -a_1$, so $a_1 = a_2 = 0$. Hence $\ker(T) = \{0\}$.

(c) $\dim(P_2) = 3 = \dim(\mathbb{R}^3)$ and $T$ is one-to-one, so $T$ is onto and $R(T) = \mathbb{R}^3$.
