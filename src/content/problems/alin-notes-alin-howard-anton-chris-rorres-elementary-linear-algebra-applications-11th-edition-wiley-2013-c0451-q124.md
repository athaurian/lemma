---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q124.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_1 : P_2 \to P_3$ and $T_2 : P_3 \to P_3$ be the linear transformations given by the formulas
$$T_1(p(x)) = xp(x) \quad \text{and} \quad T_2(p(x)) = p(x + 1).$$

(a) Find formulas for $T_1^{-1}(p(x))$, $T_2^{-1}(p(x))$, and $(T_1^{-1} \circ T_2^{-1})(p(x))$.

(b) Verify that $(T_2 \circ T_1)^{-1} = T_1^{-1} \circ T_2^{-1}$.

## Hint

$T_1$ multiplies by $x$, so on its range you divide by $x$. $T_2$ shifts $x$ to $x + 1$, so its inverse shifts by $-1$. For (b) compute $(T_2 \circ T_1)(p(x))$ first.

## Solution

(a) On the range of $T_1$, which consists of the polynomials in $P_3$ divisible by $x$,
$$T_1^{-1}(p(x)) = \frac{1}{x}p(x), \qquad T_2^{-1}(p(x)) = p(x - 1).$$
Hence
$$(T_1^{-1} \circ T_2^{-1})(p(x)) = T_1^{-1}(p(x - 1)) = \frac{1}{x}p(x - 1).$$

(b) $(T_2 \circ T_1)(p(x)) = T_2(xp(x)) = (x + 1)p(x + 1)$. Its inverse takes a polynomial $q(x)$ to $q(x - 1)/(x)$:
$$(T_2 \circ T_1)^{-1}(q(x)) = \frac{1}{x}q(x - 1),$$
which is exactly $(T_1^{-1} \circ T_2^{-1})(q(x))$ from part (a). The identity is verified.
