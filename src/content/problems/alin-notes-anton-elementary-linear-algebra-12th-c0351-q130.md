---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 130
question_label: "6.2 Exercise 35"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q130.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $C[0,1]$ have the inner product in Exercise 31.

a. Show that the vectors

$$p = p(x) = 1 \quad \text{and} \quad q = q(x) = \tfrac{1}{2} - x$$

are orthogonal.

b. Show that the vectors in part (a) satisfy the Theorem of Pythagoras.

## Hint

For (a) integrate $\frac12 - x$ over $[0,1]$. For (b) compare $\|p+q\|^2$ with $\|p\|^2+\|q\|^2$.

## Solution

a. $\langle p,q\rangle = \int_0^1 (\tfrac12 - x)\,dx = \tfrac12 - \tfrac12 = 0$.

b. $\|p\|^2 = \int_0^1 1\,dx = 1$ and $\|q\|^2 = \int_0^1 (\tfrac12-x)^2\,dx = \tfrac1{12}$. Also $p+q = \tfrac32 - x$, so

$$\|p+q\|^2 = \int_0^1 \left(\tfrac32-x\right)^2 dx = \tfrac94-\tfrac32+\tfrac13 = \tfrac{13}{12} = 1+\tfrac1{12} = \|p\|^2+\|q\|^2.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q130.py` recomputes the integrals with SymPy.
