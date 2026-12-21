---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 131
question_label: "6.2 Exercise 36"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q131.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $C[-1,1]$ have the inner product in Exercise 33.

a. Show that the vectors

$$p = p(x) = x \quad \text{and} \quad q = q(x) = x^2 - 1$$

are orthogonal.

b. Show that the vectors in part (a) satisfy the Theorem of Pythagoras.

## Hint

Use that odd powers integrate to zero over $[-1,1]$.

## Solution

a. $\langle p,q\rangle = \int_{-1}^1 x(x^2-1)\,dx = \int_{-1}^1 (x^3-x)\,dx = 0$.

b. $\|p\|^2 = \int_{-1}^1 x^2\,dx = \frac23$ and $\|q\|^2 = \int_{-1}^1 (x^2-1)^2\,dx = \frac{16}{15}$. Also $p+q = x^2+x-1$, so

$$\|p+q\|^2 = \int_{-1}^1 (x^2+x-1)^2\,dx = \frac25+0-\frac23+0+2 = \frac{26}{15} = \frac23+\frac{16}{15}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q131.py` recomputes the integrals with SymPy.
