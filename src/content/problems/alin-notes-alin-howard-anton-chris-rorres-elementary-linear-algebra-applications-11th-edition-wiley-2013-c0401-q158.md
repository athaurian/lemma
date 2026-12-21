---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q158"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

33. In statistics, the quantities
$$\bar{x} = \frac{1}{n}(x_1 + x_2 + \cdots + x_n)$$
and
$$s_x^2 = \frac{1}{n-1}\left[(x_1 - \bar{x})^2 + (x_2 - \bar{x})^2 + \cdots + (x_n - \bar{x})^2\right]$$
are called, respectively, the sample mean and sample variance of $\mathbf{x} = (x_1, x_2, \dots, x_n)$.
(a) Express the quadratic form $s_x^2$ in the matrix notation $\mathbf{x}^TA\mathbf{x}$, where $A$ is symmetric.
(b) Is $s_x^2$ a positive definite quadratic form? Explain.

## Hint

Write the centered vector as $(I - \frac{1}{n}J)\mathbf{x}$, where $J$ is the all-ones matrix. For (b), test $\mathbf{x} = (1,1,\dots,1)$.

## Solution

(a) Let $J$ be the $n \times n$ matrix of all ones. The centered vector is
$$\mathbf{x} - \bar{x}\mathbf{1} = \left(I - \frac{1}{n}J\right)\mathbf{x},$$
so
$$s_x^2 = \frac{1}{n-1}\left\|\left(I-\frac{1}{n}J\right)\mathbf{x}\right\|^2 = \mathbf{x}^T\frac{1}{n-1}\left(I-\frac{1}{n}J\right)\mathbf{x}.$$
Thus
$$A = \frac{1}{n-1}\left(I - \frac{1}{n}J\right),$$
which is symmetric.

(b) No. The vector $\mathbf{x} = (1,1,\dots,1)$ gives $s_x^2 = 0$ although $\mathbf{x} \neq \mathbf{0}$, since all entries equal the mean. Equivalently, $A$ has eigenvalue $0$ with eigenvector $(1,\dots,1)$ (and eigenvalue $1/(n-1)$ on the orthogonal complement). Hence $s_x^2$ is positive semidefinite but not positive definite.
