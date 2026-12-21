---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q134.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–24, confirm that the Cauchy–Schwarz inequality holds for the given vectors using the stated inner product.

24. The vectors
$$u = \begin{bmatrix} 1 \\ 1 \end{bmatrix} \quad \text{and} \quad v = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$$
with respect to the inner product in Exercise 18.

## Hint

Recall from Exercise 18 that $\langle u, v\rangle = Au\cdot Av$ with $A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$. Compute the images and their dot products.

## Solution

With $A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$,
$$Au = \begin{bmatrix} 3 \\ 2 \end{bmatrix}, \qquad Av = \begin{bmatrix} 1 \\ 0 \end{bmatrix},$$
so
$$\langle u, v\rangle = 3\cdot 1 + 2\cdot 0 = 3, \qquad \langle u, u\rangle = 9 + 4 = 13, \qquad \langle v, v\rangle = 1 + 0 = 1.$$
Then $|\langle u, v\rangle|^2 = 9$ and $\langle u, u\rangle\langle v, v\rangle = 13\cdot 1 = 13$, so
$$9 \le 13,$$
and the inequality holds.
