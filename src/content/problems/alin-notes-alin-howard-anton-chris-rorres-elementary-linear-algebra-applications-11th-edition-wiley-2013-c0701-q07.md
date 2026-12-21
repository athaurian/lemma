---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.17 (Harvesting of Animal Populations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1017"
question_number: 7
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 704 / book p. 690)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed claim that the largest one-age-class yield occurs at i = 9 does not reproduce: h_i leaves [0,1] from i = 6 on, and among admissible policies the largest yield is at i = 1. The i = 9 optimum is the two-age-class result of Exercise T1."
---

## Problem

Using the algorithm in Exercise T1, do the one-age-class calculations for $h_i = h$ and $h_k = 0$ for $k \ne i$ for $i = 1, 2, \ldots, 12$. Construct a summary table consisting of the values of $h_i$ and the percentage yields using $i = 1, 2, \ldots, 12$, which will show that the largest of these yields occurs when $i = 9$.

## Hint

For a single harvested class, $h_i = (R-1)/R_i$ with $R_i = a_ib_1\cdots b_{i-1} + \cdots + a_nb_1\cdots b_{n-1}$, and the yield is $1 - \sum x_k/\sum (L\mathbf{x}_1)_k$. Reject entries with $h_i$ outside $[0,1]$.

## Solution

With $R = 2.5137$ and $R_i$ as in Exercise 4, $h_i = (R-1)/R_i$, and the yield is computed from $\mathbf{x}_1 = (1, b_1, \ldots, b_1\cdots b_{i-1}, 0, \ldots)^T$ and $L\mathbf{x}_1$. The table is:

| $i$ | $h_i$ | yield |
| --- | --- | --- |
| 1 | 0.6022 | 17.77% |
| 2 | 0.6022 | 13.05% |
| 3 | 0.6114 | 11.57% |
| 4 | 0.7029 | 12.37% |
| 5 | 0.8512 | 13.87% |
| 6 | 1.0715 | rejected ($h_i > 1$) |
| 7 | 1.4684 | rejected ($h_i > 1$) |
| 8 | 2.1908 | rejected ($h_i > 1$) |
| 9 | 3.5715 | rejected ($h_i > 1$) |
| 10 | 6.6362 | rejected ($h_i > 1$) |
| 11 | 15.8581 | rejected ($h_i > 1$) |
| 12 | 59.9395 | rejected ($h_i > 1$) |

Per the algorithm, only $i = 1, \ldots, 5$ are admissible, and among them the largest yield is at $i = 1$ ($17.8\%$). The numerical table does not support the printed statement that the maximum is at $i = 9$: the value $h_9 \approx 3.57$ is not a valid harvesting fraction, and $i = 9$ is instead the optimum of the two-age-class calculation in Exercise T1. The printed claim is retained verbatim above, but the computed optimum is $i = 1$.
