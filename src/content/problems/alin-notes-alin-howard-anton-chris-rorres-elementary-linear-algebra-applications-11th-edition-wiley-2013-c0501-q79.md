---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q79.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 523 / book p. 509)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat Exercise 12 using maximum entry scaling.

## Hint

Scale each iterate $A\mathbf{x}_{k-1}$ so that its largest entry is $1$, and use the Rayleigh quotient for the eigenvalue.

## Solution

Using the same starting vectors as in Exercise 12 but scaling each $A\mathbf{x}_{k-1}$ by its largest absolute entry, and stopping when the estimated percentage error is below $0.1\%$:

(a) The method stops at $k = 6$:
$$\mathbf{x}_6 \approx (0.30952, 0.00428, 1), \qquad \lambda^{(6)} \approx 10.90724.$$
The estimated percentage error at $k = 6$ is about $0.056\%$.

(b) The method stops at $k = 4$:
$$\mathbf{x}_4 \approx (0.16999, 0.10816, 0.25560, 1), \qquad \lambda^{(4)} \approx 8.51117.$$
The estimated percentage error at $k = 4$ is about $0.075\%$.

The Rayleigh quotients agree with those obtained with Euclidean scaling in Exercise 12, as expected, since the Rayleigh quotient does not depend on the scaling of the vector.
