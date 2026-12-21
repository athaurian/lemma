---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 93
question_label: "6.1 Exercise T2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q93.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 365 / book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let the vector space $P_4$ have the evaluation inner product at the points

$$-2, -1, 0, 1, 2$$

and let

$$p = p(x) = x + x^3 \quad \text{and} \quad q = q(x) = 1 + x^2 + x^4.$$

a. Compute $\langle p, q\rangle$, $\|p\|$, and $\|q\|$.

b. Verify that the identities in Exercises 44 and 45 hold for the vectors $p$ and $q$.

## Hint

Under the evaluation inner product, sums and norms are computed from the five values $p(-2), \ldots, p(2)$.

## Solution

The values are:

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $p(x)$ | $-10$ | $-2$ | $0$ | $2$ | $10$ |
| $q(x)$ | $21$ | $3$ | $1$ | $3$ | $21$ |

a. $\langle p,q\rangle = (-10)(21)+(-2)(3)+0(1)+2(3)+10(21) = -210-6+0+6+210 = 0$.

$\|p\| = \sqrt{100+4+0+4+100} = \sqrt{208} = 4\sqrt{13}$.

$\|q\| = \sqrt{441+9+1+9+441} = \sqrt{901}$.

b. Since $\langle p,q\rangle = 0$, $p$ and $q$ are orthogonal, so $\|p+q\|^2 = \|p\|^2+\|q\|^2$ and $\|p-q\|^2 = \|p\|^2+\|q\|^2$. Both equal $208+901 = 1109$, so the identity of Exercise 44 gives $(1109-1109)/4 = 0 = \langle p,q\rangle$, and the identity of Exercise 45 gives $1109+1109 = 2218 = 2(208)+2(901)$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q93.py` recomputes the values and both identities.
