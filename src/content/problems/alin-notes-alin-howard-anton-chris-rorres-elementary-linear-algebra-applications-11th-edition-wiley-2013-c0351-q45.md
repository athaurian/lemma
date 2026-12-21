---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q45.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 358 / book p. 344)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ be a $3 \times 3$ matrix, one of whose eigenvalues is $1$. Given that both the sum and the product of all three eigenvalues is $6$, what are the possible values for the remaining two eigenvalues?

## Hint

Let the remaining eigenvalues be $\lambda_2$ and $\lambda_3$. Then $1 + \lambda_2 + \lambda_3 = 6$ and $1 \cdot \lambda_2\lambda_3 = 6$, so they are the roots of a quadratic.

## Solution

Let the eigenvalues be $1$, $\lambda_2$, and $\lambda_3$. The conditions give
$$\lambda_2 + \lambda_3 = 6 - 1 = 5, \qquad \lambda_2\lambda_3 = 6.$$
Hence $\lambda_2$ and $\lambda_3$ are the roots of
$$t^2 - 5t + 6 = 0,$$
that is, $(t - 2)(t - 3) = 0$. The remaining two eigenvalues are therefore
$$2 \text{ and } 3.$$
