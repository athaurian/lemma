---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q118.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that the linear transformations $T_1 : P_2 \to P_2$ and $T_2 : P_2 \to P_3$ are given by the formulas $T_1(p(x)) = p(x + 1)$ and $T_2(p(x)) = xp(x)$. Find $(T_2 \circ T_1)(a_0 + a_1x + a_2x^2)$.

## Hint

Apply $T_1$ by replacing $x$ with $x + 1$, then multiply the result by $x$.

## Solution

$$T_1(a_0 + a_1x + a_2x^2) = a_0 + a_1(x + 1) + a_2(x + 1)^2,$$
and multiplying by $x$,
$$(T_2 \circ T_1)(a_0 + a_1x + a_2x^2) = a_0x + a_1x(x + 1) + a_2x(x + 1)^2.$$
Expanded, this is $a_2x^3 + (a_1 + 2a_2)x^2 + (a_0 + a_1 + a_2)x$.
