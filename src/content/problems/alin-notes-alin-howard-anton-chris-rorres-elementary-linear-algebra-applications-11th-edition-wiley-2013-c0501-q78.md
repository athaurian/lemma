---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es92"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q78.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 523 / book p. 509)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat Exercise 12, but this time stop when all corresponding entries in two successive eigenvector approximations differ by less than $0.01$ in absolute value.

## Hint

Compare $\mathbf{x}_k$ and $\mathbf{x}_{k-1}$ entry by entry, and stop at the first $k$ where the largest difference is below $0.01$.

## Solution

Using the same starting vectors and the Euclidean power method as in Exercise 12:

(a) With $\mathbf{x}_0 = (1,1,1)$, the largest entry difference between successive iterates first falls below $0.01$ at $k = 7$:
$$\mathbf{x}_7 \approx (0.29096, -0.00476, 0.95672), \qquad \lambda^{(7)} \approx 10.90895.$$
At $k = 6$ the largest difference was about $0.0125$, and at $k = 7$ it is about $0.0056$.

(b) With $\mathbf{x}_0 = (1,1,1,1)$, the largest difference first falls below $0.01$ at $k = 6$:
$$\mathbf{x}_6 \approx (0.15805, 0.10985, 0.22749, 0.95457), \qquad \lambda^{(6)} \approx 8.51343.$$
At $k = 5$ the largest difference was about $0.0127$, and at $k = 6$ it is about $0.0046$.
