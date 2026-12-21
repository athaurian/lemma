---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q76.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

10. Let $T : P_2 \to P_3$ be the linear transformation defined by $T(p(x)) = xp(x)$. Which of the following are in $\ker(T)$?
(a) $x^2$
(b) $0$
(c) $1 + x$
(d) $-x$

## Hint

$\ker(T)$ is the set of polynomials $p$ with $xp(x) = 0$.

## Solution

Since $xp(x)$ is the zero polynomial exactly when $p(x)$ is the zero polynomial, $\ker(T) = \{0\}$.

(a) $T(x^2) = x^3 \ne 0$, not in the kernel.
(b) $T(0) = 0$, in the kernel.
(c) $T(1+x) = x + x^2 \ne 0$, not in the kernel.
(d) $T(-x) = -x^2 \ne 0$, not in the kernel.

Only (b) is in $\ker(T)$.
