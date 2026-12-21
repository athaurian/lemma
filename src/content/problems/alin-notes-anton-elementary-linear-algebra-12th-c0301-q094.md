---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q094"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 94
question_label: "5.1 Exercise 29"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the result in Exercise 28 to show that if

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$$

then the solutions of the characteristic equation of $A$ are

$$\lambda = \frac{1}{2}\left[(a + d) \pm \sqrt{(a - d)^{2} + 4bc}\right].$$

Use this result to show that $A$ has

a. two distinct real eigenvalues if $(a - d)^{2} + 4bc > 0$.

b. two repeated real eigenvalues if $(a - d)^{2} + 4bc = 0$.

c. complex conjugate eigenvalues if $(a - d)^{2} + 4bc < 0$.

## Hint

Apply the quadratic formula to the equation $\lambda^{2} - (a + d)\lambda + (ad - bc) = 0$ and rewrite the discriminant.

## Solution

By Exercise 28 the characteristic equation is

$$\lambda^{2} - (a + d)\lambda + (ad - bc) = 0.$$

The quadratic formula gives

$$\lambda = \frac{(a + d) \pm \sqrt{(a + d)^{2} - 4(ad - bc)}}{2}.$$

The discriminant simplifies as

$$(a + d)^{2} - 4(ad - bc) = a^{2} + 2ad + d^{2} - 4ad + 4bc = (a - d)^{2} + 4bc,$$

so

$$\lambda = \frac{1}{2}\left[(a + d) \pm \sqrt{(a - d)^{2} + 4bc}\right].$$

Let $\Delta = (a - d)^{2} + 4bc$.

**a.** If $\Delta > 0$, then $\sqrt{\Delta}$ is a positive real number, so the two values $\frac{1}{2}\left[(a + d) + \sqrt{\Delta}\right]$ and $\frac{1}{2}\left[(a + d) - \sqrt{\Delta}\right]$ are distinct real numbers.

**b.** If $\Delta = 0$, both values reduce to $\lambda = \frac{a + d}{2}$, one repeated real eigenvalue.

**c.** If $\Delta < 0$, then $\sqrt{\Delta} = i\sqrt{-\Delta}$ and the eigenvalues are

$$\lambda = \frac{a + d}{2} \pm i\frac{\sqrt{-\Delta}}{2},$$

a complex conjugate pair.
