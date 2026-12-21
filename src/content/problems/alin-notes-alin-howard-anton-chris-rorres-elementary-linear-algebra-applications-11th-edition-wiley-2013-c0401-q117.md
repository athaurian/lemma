---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

27. Use the result in Exercise 29 of Section 5.1 to prove Theorem 7.2.2(a) for $2 \times 2$ symmetric matrices.

Theorem 7.2.2(a): If $A$ is a symmetric matrix with real entries, then the eigenvalues of $A$ are all real numbers.

## Hint

Exercise 29 of Section 5.1 gives the characteristic polynomial $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A)$ of a $2 \times 2$ matrix. Show its discriminant is nonnegative for symmetric $A$.

## Solution

Let $A = \begin{bmatrix} a & b \\ b & c \end{bmatrix}$ be symmetric with real entries. By Exercise 29 of Section 5.1, its characteristic polynomial is
$$\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = \lambda^2 - (a+c)\lambda + (ac-b^2).$$
The discriminant is
$$(a+c)^2 - 4(ac-b^2) = a^2 - 2ac + c^2 + 4b^2 = (a-c)^2 + 4b^2 \ge 0.$$
A quadratic with nonnegative discriminant has real roots, so both eigenvalues of $A$ are real.
