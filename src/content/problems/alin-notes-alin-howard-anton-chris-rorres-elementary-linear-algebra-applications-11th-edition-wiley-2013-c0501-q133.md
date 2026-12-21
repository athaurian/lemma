---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 9 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch9sup"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that a symmetric matrix $A$ has distinct eigenvalues $\lambda_1 = 8$, $\lambda_2 = 1.4$, $\lambda_3 = 2.3$, and $\lambda_4 = -8.1$. What can you say about the convergence of the Rayleigh quotients?

## Hint

The rate of convergence is governed by the ratio of the largest absolute eigenvalue to the next largest.

## Solution

The dominant eigenvalue is $\lambda_4 = -8.1$, since $|-8.1| = 8.1 > 8$. The convergence rate of the Rayleigh quotients is governed by
\[\frac{|\lambda_4|}{|\lambda_1|} = \frac{8.1}{8} \approx 1.01,\]
which is very close to $1$. So the power method still converges to $-8.1$, but extremely slowly: many iterations are needed before the Rayleigh quotients are accurate. In addition, because the dominant eigenvalue is negative, the eigenvector iterates alternate in sign at each step, so the eigenvector sequence also oscillates before settling.
