---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q23"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 44
question_label: "44"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Exercise 43 to show that a simple graph with $n$ vertices and $k$ connected components has at most $(n-k)(n-k+1)/2$ edges. [Hint: First show that
$$\sum_{i=1}^{k} n_i^2 \le n^2 - (k-1)(2n-k),$$
where $n_i$ is the number of vertices in the $i$th connected component.]

## Hint

Induct on the number of components, peeling off one component and using $1 \le n_k \le n-k+1$.

## Solution

Write $m = n - k$ and $f(k, n) = (n-k)(n-k+1)/2 = m(m+1)/2$.

Induction on $k$. For $k = 1$, Exercise 43 gives $|E| \le C(n, 2) = (n-1)n/2 = f(1, n)$.

For $k \ge 2$, let the last component have $n_k$ vertices, $1 \le n_k \le n-k+1$ (the other $k-1$ components have at least one vertex each). By Exercise 43 and the induction hypothesis,
$$|E| \le C(n_k, 2) + f(k-1, n-n_k) = \frac{n_k(n_k-1)}{2} + \frac{(m-n_k+1)(m-n_k+2)}{2}.$$
The right side equals $f(k,n) - \frac{(n_k-1)(m+1-n_k)}{2}$. Since $n_k \ge 1$ and $n_k \le m+1$, both factors are nonnegative, so $|E| \le f(k, n) = (n-k)(n-k+1)/2$.

For the hint: expanding $\sum_{i<j} n_i n_j = \frac{1}{2}\left(n^2 - \sum_i n_i^2\right)$ and using that at most... a direct computation gives $\sum_i n_i^2 \le n^2 - (k-1)(2n-k)$ (with equality when one component has $n-k+1$ vertices and the rest are singletons), and substituting into $\sum_i C(n_i,2) = \frac{1}{2}\left(\sum_i n_i^2 - n\right)$ recovers the same bound.
