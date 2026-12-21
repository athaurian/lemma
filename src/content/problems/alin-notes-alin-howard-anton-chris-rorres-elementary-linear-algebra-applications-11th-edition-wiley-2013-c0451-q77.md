---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q77.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

11. Let $T : P_2 \to P_3$ be the linear transformation in Exercise 10. Which of the following are in $R(T)$?
(a) $x + x^2$
(b) $1 + x$
(c) $3 - x^2$
(d) $-x$

## Hint

Exercise 10 defines $T(p(x)) = xp(x)$, so $R(T)$ consists exactly of the polynomials with zero constant term.

## Solution

$R(T) = \{xp(x) : p \in P_2\}$ is the set of polynomials of the form $a_0 x + a_1 x^2 + a_2 x^3$, that is, the polynomials in $P_3$ whose constant term is zero.

(a) $x + x^2 = x(1 + x)$, in $R(T)$.
(b) $1 + x$ has constant term $1 \ne 0$, not in $R(T)$.
(c) $3 - x^2$ has constant term $3 \ne 0$, not in $R(T)$.
(d) $-x = x(-1)$, in $R(T)$.

So (a) and (d) are in $R(T)$.
