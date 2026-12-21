---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 535 / book p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the singular values of $A^TA$ are the squares of the singular values of $A$.

## Hint

$A^TA$ is symmetric positive semidefinite, so its singular values are its eigenvalues, and the singular values of $A$ are defined as the square roots of those eigenvalues.

## Solution

Let $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n \ge 0$ be the eigenvalues of $A^TA$. By definition the singular values of $A$ are
$$\sigma_i = \sqrt{\lambda_i}.$$

The matrix $A^TA$ is symmetric with nonnegative eigenvalues, so it is positive semidefinite. Its singular values are the square roots of the eigenvalues of $(A^TA)^T(A^TA) = (A^TA)^2$, whose eigenvalues are $\lambda_i^2$. Hence the singular values of $A^TA$ are $\sqrt{\lambda_i^2} = \lambda_i$ (since $\lambda_i \ge 0$).

Therefore the singular values of $A^TA$ are
$$\lambda_i = \sigma_i^2,$$
the squares of the singular values of $A$.
