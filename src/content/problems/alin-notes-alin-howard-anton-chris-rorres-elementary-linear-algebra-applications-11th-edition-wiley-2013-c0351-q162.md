---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q162"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 52
question_label: "52"
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q162.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

52. Let $T: P_2 \to P_2$ be the linear transformation defined by
$$T(a + bx + cx^2) = 3a - cx^2$$
and let $p = 1 + x$.

(a) Assuming that $P_2$ has the standard inner product, find all vectors $q$ in $P_2$ such that $\langle p, q\rangle = \langle T(p), T(q)\rangle$.

(b) Assuming that $P_2$ has the evaluation inner product at the points $x_0 = -1$, $x_1 = 0$, $x_2 = 1$, find all vectors $q$ in $P_2$ such that $\langle p, q\rangle = \langle T(p), T(q)\rangle$.

## Hint

Write $q = q_0 + q_1x + q_2x^2$. Then $T(p) = 3$ and $T(q) = 3q_0 - q_2x^2$. Compute both sides of the equation in each part.

## Solution

Write $q = q_0 + q_1x + q_2x^2$. Since $p = 1 + x$ and $T(a + bx + cx^2) = 3a - cx^2$,
$$T(p) = 3, \qquad T(q) = 3q_0 - q_2x^2.$$

(a) With the standard inner product, $\langle p, q\rangle = 1\cdot q_0 + 1\cdot q_1 + 0\cdot q_2 = q_0 + q_1$, and $\langle T(p), T(q)\rangle = 3\cdot 3q_0 + 0\cdot(-q_2) = 9q_0$. The equation $q_0 + q_1 = 9q_0$ gives $q_1 = 8q_0$. Hence
$$q = q_0(1 + 8x) + q_2x^2, \quad q_0, q_2 \in R.$$

(b) With the evaluation inner product at $-1, 0, 1$,
$$\langle p, q\rangle = p(-1)q(-1) + p(0)q(0) + p(1)q(1) = 0 + q_0 + 2(q_0 + q_1 + q_2) = 3q_0 + 2q_1 + 2q_2.$$
Also $T(p) = 3$ and $T(q)$ takes the values $3q_0 - q_2$, $3q_0$, $3q_0 - q_2$ at $-1, 0, 1$, so
$$\langle T(p), T(q)\rangle = 3[(3q_0 - q_2) + 3q_0 + (3q_0 - q_2)] = 27q_0 - 6q_2.$$
The equation $3q_0 + 2q_1 + 2q_2 = 27q_0 - 6q_2$ gives $q_1 = 12q_0 - 4q_2$. Hence
$$q = q_0 + (12q_0 - 4q_2)x + q_2x^2, \quad q_0, q_2 \in R.$$
