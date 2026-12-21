---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 144
question_label: "6.2 Exercise 49"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let $f(x)$ and $g(x)$ be continuous functions on $[0,1]$. Prove:

a. $\left[\int_0^1 f(x)g(x)\,dx\right]^2 \le \left[\int_0^1 f^2(x)\,dx\right]\left[\int_0^1 g^2(x)\,dx\right]$

b. $\left[\int_0^1 [f(x)+g(x)]^2\,dx\right]^{1/2} \le \left[\int_0^1 f^2(x)\,dx\right]^{1/2}+\left[\int_0^1 g^2(x)\,dx\right]^{1/2}$

[Hint: Use the Cauchy–Schwarz inequality.]

## Hint

Both are Cauchy–Schwarz and the triangle inequality for the inner product $\langle f,g\rangle = \int_0^1 fg$.

## Solution

On $C[0,1]$, $\langle f,g\rangle = \int_0^1 f(x)g(x)\,dx$ is an inner product, with $\|f\| = \left(\int_0^1 f^2\right)^{1/2}$.

a. This is $\langle f,g\rangle^2 \le \|f\|^2\|g\|^2$, the Cauchy–Schwarz inequality.

b. This is $\|f+g\| \le \|f\|+\|g\|$, the triangle inequality, which follows from

$$\|f+g\|^2 = \|f\|^2+2\langle f,g\rangle+\|g\|^2 \le \|f\|^2+2|\langle f,g\rangle|+\|g\|^2 \le \|f\|^2+2\|f\|\|g\|+\|g\|^2 = (\|f\|+\|g\|)^2.$$
