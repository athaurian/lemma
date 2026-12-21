---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q82.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

16. Let $T : P_2 \to P_2$ be the contraction operator with factor $k = 1/4$.
(a) Find $T(1 + 4x + 8x^2)$.
(b) Find the rank and nullity of $T$.

## Hint

A contraction multiplies every polynomial by $k = 1/4$. For $k \ne 0$ its kernel is trivial.

## Solution

(a) $T(1 + 4x + 8x^2) = \tfrac{1}{4}(1 + 4x + 8x^2) = \tfrac{1}{4} + x + 2x^2$.

(b) $T(p) = \tfrac{1}{4}p$, so $T(p) = 0$ forces $p = 0$: $\operatorname{nullity}(T) = 0$. Since $\dim(P_2) = 3$, $\operatorname{rank}(T) = 3 - 0 = 3$. Equivalently, $T$ is invertible with inverse $T^{-1}(p) = 4p$.
