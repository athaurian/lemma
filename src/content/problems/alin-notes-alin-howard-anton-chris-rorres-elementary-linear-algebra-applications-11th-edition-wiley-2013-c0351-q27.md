---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 357 / book p. 343)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Show that if $0 < \theta < \pi$, then
$$A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$$
has no real eigenvalues and consequently no real eigenvectors.

(b) Give a geometric explanation of the result in part (a).

## Hint

Compute the characteristic polynomial and its discriminant. For the geometry, remember what multiplication by $A$ does to a vector.

## Solution

(a) The characteristic polynomial is
$$\det(\lambda I - A) = (\lambda - \cos\theta)^2 + \sin^2\theta = \lambda^2 - 2\cos\theta\,\lambda + 1.$$
Its discriminant is
$$(2\cos\theta)^2 - 4 = 4\cos^2\theta - 4 = -4\sin^2\theta < 0,$$
because $0 < \theta < \pi$ implies $\sin\theta \ne 0$. Hence the eigenvalues are
$$\lambda = \cos\theta \pm i\sin\theta = e^{\pm i\theta},$$
which are nonreal. A real eigenvector would belong to a real eigenvalue, so $A$ has no real eigenvectors either.

(b) Multiplication by $A$ rotates every vector in $\mathbb{R}^2$ counterclockwise through the angle $\theta$ about the origin. For $0 < \theta < \pi$ the rotated vector points in a different direction from the original, so no nonzero vector is mapped to a scalar multiple of itself. That is exactly why there is no real eigenvector, and no real eigenvalue.
