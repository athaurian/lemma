---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 358 / book p. 344)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ is an $n \times n$ matrix and $n$ is odd, then $A$ has at least one real eigenvalue.

## Hint

The characteristic polynomial has real coefficients and odd degree. Nonreal roots of a real polynomial occur in conjugate pairs.

## Solution

The characteristic polynomial $p(\lambda) = \det(\lambda I - A)$ has real coefficients and, by Exercise 37 of Section 5.1, degree $n$. Since $n$ is odd, $p$ has an odd number of roots counted with multiplicity.

Nonreal roots of a polynomial with real coefficients occur in conjugate pairs: if $p(z) = 0$ then $p(\bar{z}) = 0$. Hence the nonreal roots account for an even number of roots, and an odd total forces at least one root to be real.

Every root of the characteristic polynomial is an eigenvalue of $A$, so $A$ has at least one real eigenvalue.
