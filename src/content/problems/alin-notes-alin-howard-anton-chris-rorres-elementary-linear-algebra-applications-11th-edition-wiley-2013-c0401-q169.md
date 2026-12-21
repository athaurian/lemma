---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q169.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-4, find the maximum and minimum values of the given quadratic form subject to the constraint $x^2 + y^2 = 1$, and determine the values of $x$ and $y$ at which the maximum and minimum occur.

4. $5x^2 + 5xy$

## Hint

The matrix is $\begin{bmatrix} 5 & 5/2 \\ 5/2 & 0 \end{bmatrix}$ with eigenvalues $\frac{5 \pm 5\sqrt{2}}{2}$.

## Solution

The matrix is $A = \begin{bmatrix} 5 & \frac{5}{2} \\ \frac{5}{2} & 0 \end{bmatrix}$ with eigenvalues
$$\lambda_{\pm} = \frac{5 \pm 5\sqrt{2}}{2}.$$
Hence the maximum is $\frac{5+5\sqrt{2}}{2}$ and the minimum is $\frac{5-5\sqrt{2}}{2}$. They are attained at the unit eigenvectors, which are proportional to $(1+\sqrt{2}, 1)$ for $\lambda_+$ and $(1-\sqrt{2}, 1)$ for $\lambda_-$. Numerically, the maximum occurs at about $(0.9239, 0.3827)$ and the minimum at about $(-0.3827, 0.9239)$ (and at their negatives).
