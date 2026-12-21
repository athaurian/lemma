---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q90"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q90.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

24. Let $T : P_2 \to P_2$ be the mapping defined by
$$T(a_0 + a_1 x + a_2 x^2) = 3a_0 + a_1 x + (a_0 + a_1)x^2$$
(a) Show that $T$ is linear.
(b) Find a basis for the kernel of $T$.
(c) Find a basis for the range of $T$.

## Hint

On coefficient vectors the map is $(a_0, a_1, a_2) \mapsto (3a_0, a_1, a_0 + a_1)$. Solve the homogeneous equations for the kernel and read off the range from the image of the standard basis.

## Solution

(a) Both sides are linear in the coefficients: for $p$ with coefficients $a_i$ and $q$ with coefficients $b_i$,
$$T(p + q) = 3(a_0 + b_0) + (a_1 + b_1)x + \big((a_0 + b_0) + (a_1 + b_1)\big)x^2 = T(p) + T(q),$$
and $T(cp) = cT(p)$.

(b) $T(p) = 0$ gives $3a_0 = 0$, $a_1 = 0$ and $a_0 + a_1 = 0$, so $a_0 = a_1 = 0$, while $a_2$ is free. Hence
$$\ker(T) = \operatorname{span}\{x^2\},$$
a one-dimensional kernel with basis $\{x^2\}$.

(c) $T(1) = 3 + x^2$, $T(x) = x + x^2$, $T(x^2) = 0$. Hence
$$R(T) = \operatorname{span}\{3 + x^2, x + x^2\},$$
which is two-dimensional with basis $\{3 + x^2, x + x^2\}$. This agrees with $\dim(P_2) = 1 + 2$.
