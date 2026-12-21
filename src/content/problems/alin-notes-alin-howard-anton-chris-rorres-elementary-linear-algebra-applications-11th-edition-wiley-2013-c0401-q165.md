---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 40
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q165.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 443 / book p. 429)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Use the eigenvalues of the following matrix to determine whether it is positive definite, negative definite, or indefinite, and then confirm your conclusion using Theorem 7.3.4.
$$A = \begin{bmatrix} -5 & -3 & 0 & 3 & 0 \\ -3 & -2 & 0 & 2 & 0 \\ 0 & 0 & -1 & 1 & 1 \\ 3 & 2 & 1 & -8 & 2 \\ 0 & 0 & 1 & 2 & -7 \end{bmatrix}$$

## Hint

The characteristic polynomial is not easily factored, but Descartes' rule or numerics show all roots are negative. Then compute the leading principal minors.

## Solution

The characteristic polynomial is
$$p(\lambda) = \lambda^5 + 23\lambda^4 + 165\lambda^3 + 398\lambda^2 + 202\lambda + 21.$$
All coefficients are positive, and the roots are all real and negative (numerically $\lambda \approx -11.62, -7.10, -3.64, -0.497, -0.141$). Since every eigenvalue is negative, $A$ is negative definite.

Using Theorem 7.3.4, the leading principal minors are
$$-5, \quad 1, \quad -1, \quad 5, \quad -21,$$
which alternate in sign starting with a negative value. By Theorem 7.3.4(b) this confirms that $A$ is negative definite.
