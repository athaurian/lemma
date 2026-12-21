---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let $V$ be the vector space $C^1[0, 1]$ and let $T : V \to \mathbb{R}$ be defined by
$$T(f) = f(0) + 2f'(0) + 3f(1).$$
Verify that $T$ is a linear transformation. Determine whether $T$ is one-to-one, and justify your conclusion.

## Hint

Linearity follows from the linearity of evaluation and differentiation. For one-to-one, look for a nonzero function with $f(0) + 2f'(0) + 3f(1) = 0$, for instance a linear function.

## Solution

For $f, g \in V$ and scalars $a, b$,
$$T(af + bg) = (af + bg)(0) + 2(af + bg)'(0) + 3(af + bg)(1) = aT(f) + bT(g),$$
because evaluation at a point and differentiation are linear. Hence $T$ is linear.

$T$ is not one-to-one. Take $f(x) = 4x - 5$, a nonzero function in $V$. Then $f(0) = -5$, $f'(0) = 4$, and $f(1) = -1$, so
$$T(f) = -5 + 2 \cdot 4 + 3 \cdot (-1) = 0.$$
A nonzero vector lies in the kernel, so $T$ is not one-to-one.
