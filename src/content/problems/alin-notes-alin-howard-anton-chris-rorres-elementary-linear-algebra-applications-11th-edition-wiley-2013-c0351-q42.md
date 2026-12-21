---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q42.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 358 / book p. 344)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 5"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q31"
  - kind: problem
    label: "Exercise 24 of Section 5.1"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 315
has_diagram: false
---

## Problem

Suppose that a $4 \times 4$ matrix $A$ has eigenvalues $\lambda_1 = 1$, $\lambda_2 = -2$, $\lambda_3 = 3$, and $\lambda_4 = -3$.

(a) Use the method of Exercise 24 of Section 5.1 to find $\det(A)$.

(b) Use Exercise 5 above to find $\operatorname{tr}(A)$.

## Hint

The determinant is the product of the eigenvalues, and the trace is their sum. Both also follow from the characteristic polynomial: $p(0) = \det(-A)$ and the coefficient of $\lambda^{n-1}$ is $-\operatorname{tr}(A)$.

## Solution

The characteristic polynomial is
$$p(\lambda) = (\lambda - 1)(\lambda + 2)(\lambda - 3)(\lambda + 3).$$

(a) The method of Exercise 24 of Section 5.1 uses $p(0) = \det(-A) = (-1)^4\det(A) = \det(A)$. Hence
$$\det(A) = p(0) = (-1)(2)(-3)(3) = 18,$$
which is the product of the eigenvalues.

(b) By Exercise 5, the coefficient of $\lambda^3$ in $p(\lambda)$ is $-\operatorname{tr}(A)$. Expanding, the coefficient of $\lambda^3$ is $-(1 - 2 + 3 - 3) = 1$, so
$$\operatorname{tr}(A) = -(1) = -1,$$
which is the sum $1 - 2 + 3 - 3$ of the eigenvalues.
