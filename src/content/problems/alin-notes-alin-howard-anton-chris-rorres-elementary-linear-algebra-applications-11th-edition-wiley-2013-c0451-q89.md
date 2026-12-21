---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q89.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

23. Let $T : P_3 \to P_2$ be the mapping defined by
$$T(a_0 + a_1 x + a_2 x^2 + a_3 x^3) = 5a_0 + a_3 x^2$$
(a) Show that $T$ is linear.
(b) Find a basis for the kernel of $T$.
(c) Find a basis for the range of $T$.

## Hint

Read $T$ as a linear map on coefficient vectors: $(a_0, a_1, a_2, a_3) \mapsto (5a_0, 0, a_3)$. Identify which coefficients are forced to zero.

## Solution

(a) If $p = a_0 + a_1 x + a_2 x^2 + a_3 x^3$ and $q = b_0 + b_1 x + b_2 x^2 + b_3 x^3$, then
$$T(p + q) = 5(a_0 + b_0) + (a_3 + b_3)x^2 = (5a_0 + a_3 x^2) + (5b_0 + b_3 x^2) = T(p) + T(q),$$
and $T(cp) = 5ca_0 + ca_3 x^2 = cT(p)$. So $T$ is linear.

(b) $T(p) = 0$ means $5a_0 = 0$ and $a_3 = 0$, while $a_1$ and $a_2$ are free. Hence
$$\ker(T) = \{a_1 x + a_2 x^2\} = \operatorname{span}\{x, x^2\},$$
so $\{x, x^2\}$ is a basis and $\operatorname{nullity}(T) = 2$.

(c) The range consists of the polynomials $5a_0 + a_3 x^2$, that is
$$R(T) = \operatorname{span}\{1, x^2\},$$
so $\{1, x^2\}$ is a basis and $\operatorname{rank}(T) = 2$. This matches $\dim(P_3) = 2 + 2$.
