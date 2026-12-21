---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.17 (Harvesting of Animal Populations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1017"
question_number: 6
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 704 / book p. 690)"
rubric_files: []
has_diagram: false
---

## Problem

The results of Theorem 10.17.1 suggest the following algorithm for determining the optimal sustainable yield.

(i) For each value of $i = 1, 2, \ldots, n$, set $h_i = h$ and $h_k = 0$ for $k \ne i$ and calculate the respective yields. These $n$ calculations give the one-age-class results. Of course, any calculation leading to a value of $h$ not between $0$ and $1$ is rejected.

(ii) For each value of $i = 1, 2, \ldots, n-1$ and $j = i+1, i+2, \ldots, n$, set $h_i = h$, $h_j = 1$, and $h_k = 0$ for $k \ne i, j$ and calculate the respective yields. These $\frac{1}{2}n(n-1)$ calculations give the two-age-class results. Of course, any calculation leading to a value of $h$ not between $0$ and $1$ is again rejected.

(iii) Of the yields calculated in parts (i) and (ii), the largest is the optimal sustainable yield. Note that there will be at most
$$n + \frac{1}{2}n(n-1) = \frac{1}{2}n(n+1)$$
calculations in all. Once again, some of these may lead to a value of $h$ not between $0$ and $1$ and must therefore be rejected.

If we use this algorithm for the sheep example in the text, there will be at most $\frac{1}{2}(12)(12+1) = 78$ calculations to consider. Use a computer to do the two-age-class calculations for $h_1 = h$, $h_j = 1$, and $h_k = 0$ for $k \ne 1$ or $j$ for $j = 2, 3, \ldots, 12$. Construct a summary table consisting of the values of $h_1$ and the percentage yields using $j = 2, 3, \ldots, 12$, which will show that the largest of these yields occurs when $j = 9$.

## Hint

For fixed $j$, Equation (4) reduces to $(1-h)\sum_{k=1}^{j-1} a_kb_1\cdots b_{k-1} = 1$, so $h = 1 - 1/S_j$ with $S_j = \sum_{k=1}^{j-1} a_kb_1\cdots b_{k-1}$. Compute the yield as $1 - \sum x_i/\sum (L\mathbf{x}_1)_i$.

## Solution

Use the sheep Leslie matrix from the text (Section 10.17). For a two-age-class policy with $h_1 = h$, $h_j = 1$, and all other $h_k = 0$, Equation (4) becomes
$$(1-h)\left( a_1 + a_2b_1 + \cdots + a_{j-1}b_1\cdots b_{j-2} \right) = 1,$$
so with $S_j = a_1 + a_2b_1 + \cdots + a_{j-1}b_1\cdots b_{j-2}$,
$$h = 1 - \frac{1}{S_j}.$$
The post-harvest vector is $\mathbf{x}_1 = (1, b_1, b_1b_2, \ldots, b_1\cdots b_{j-1}, 0, \ldots, 0)^T$, and the yield is $1 - \sum x_i / \sum (L\mathbf{x}_1)_i$.

The table (percentages rounded to two decimals) is:

| $j$ | $h_1$ | yield |
| --- | --- | --- |
| 2 | rejected ($S_j < 1$) | n/a |
| 3 | rejected ($S_j < 1$) | n/a |
| 4 | rejected ($S_j < 1$) | n/a |
| 5 | rejected ($S_j < 1$) | n/a |
| 6 | 0.0917 | 15.95% |
| 7 | 0.3256 | 18.40% |
| 8 | 0.4514 | 19.64% |
| 9 | 0.5215 | 19.88% |
| 10 | 0.5625 | 19.51% |
| 11 | 0.5865 | 18.89% |
| 12 | 0.5981 | 18.23% |

The largest yield is at $j = 9$, about $19.9\%$, with $h_1 \approx 0.522$, matching Equations (13) in the text. (For $j \le 5$ the prefix $S_j$ is below $1$, so $h < 0$ and the policy is rejected.)
