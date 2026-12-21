---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.8 (Forest Management)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex108"
question_number: 7
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 609 / book p. 595)"
rubric_files: []
has_diagram: false
---

## Problem

A particular forest has growth parameters given by
$$g_i = \frac{1}{i}$$
for $i = 1, 2, 3, \ldots, n-1$, where $n$ (the total number of height classes) can be chosen as large as needed. Suppose that the value of a tree in the $k$th height interval is given by
$$p_k = a(k-1)^\rho$$
where $a$ is a constant (in dollars) and $\rho$ is a parameter satisfying $1 \le \rho \le 2$.

(a) Show that the yield $Yld_k$ is given by
$$Yld_k = \frac{2a(k-1)^{\rho-1}s}{k}.$$

(b) For $\rho = 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9$ use a computer to determine the class number that should be completely harvested, and determine the optimal sustainable yield in each case. Make sure that you allow $k$ to take on only integer values in your calculations.

(c) Repeat the calculations in part (b) using $\rho = 1.91, 1.92, 1.93, 1.94, 1.95, 1.96, 1.97, 1.98, 1.99$.

(d) Show that if $\rho = 2$, then the optimal sustainable yield can never be larger than $2as$.

(e) Compare the values of $k$ determined in parts (b) and (c) to $1/(2-\rho)$, and use some calculus to explain why
$$k \simeq \frac{1}{2-\rho}.$$

## Hint

Since $1/g_i = i$, the denominator in Equation (18) is $1 + 2 + \cdots + (k-1) = k(k-1)/2$. Then maximize $f(k) = (k-1)^{\rho-1}/k$ over integers by comparing it with its continuous maximum.

## Solution

**(a)** With $g_i = 1/i$ we have $1/g_i = i$, so
$$\frac{1}{g_1} + \frac{1}{g_2} + \cdots + \frac{1}{g_{k-1}} = 1 + 2 + \cdots + (k-1) = \frac{k(k-1)}{2}.$$
Equation (18) then gives
$$Yld_k = \frac{p_ks}{k(k-1)/2} = \frac{2a(k-1)^\rho s}{k(k-1)} = \frac{2a(k-1)^{\rho-1}s}{k}.$$

**(b)** The constant $2as$ does not affect which $k$ maximizes $Yld_k$, so we compare $f(k) = (k-1)^{\rho-1}/k$ over integers $k \ge 2$. The resulting class numbers and optimal yields are:

| $\rho$ | $k$ | optimal $Yld_k$ |
| --- | --- | --- |
| 1.0 | 2 | $1.0000\,as$ |
| 1.1 | 2 | $1.0000\,as$ |
| 1.2 | 2 | $1.0000\,as$ |
| 1.3 | 2 | $1.0000\,as$ |
| 1.4 | 2 | $1.0000\,as$ |
| 1.5 | 2 | $1.0000\,as$ |
| 1.6 | 3 | $1.0105\,as$ |
| 1.7 | 3 | $1.0830\,as$ |
| 1.8 | 5 | $1.2126\,as$ |
| 1.9 | 10 | $1.4449\,as$ |

**(c)** Repeating for $\rho$ near $2$:

| $\rho$ | $k$ | optimal $Yld_k$ | $1/(2-\rho)$ |
| --- | --- | --- | --- |
| 1.91 | 11 | $1.4779\,as$ | 11.11 |
| 1.92 | 13 | $1.5133\,as$ | 12.50 |
| 1.93 | 14 | $1.5519\,as$ | 14.29 |
| 1.94 | 17 | $1.5939\,as$ | 16.67 |
| 1.95 | 20 | $1.6399\,as$ | 20.00 |
| 1.96 | 25 | $1.6908\,as$ | 25.00 |
| 1.97 | 33 | $1.7479\,as$ | 33.33 |
| 1.98 | 50 | $1.8132\,as$ | 50.00 |
| 1.99 | 100 | $1.8911\,as$ | 100.00 |

**(d)** If $\rho = 2$, then
$$Yld_k = \frac{2a(k-1)s}{k} = 2as\left(1 - \frac{1}{k}\right) < 2as$$
for every $k$, so the optimal sustainable yield is always less than $2as$ (it approaches $2as$ as $k \to \infty$).

**(e)** Treat $k$ as a continuous variable and maximize
$$\ln f(k) = (\rho-1)\ln(k-1) - \ln k.$$
Its derivative is
$$\frac{\rho-1}{k-1} - \frac{1}{k} = 0 \iff k(\rho-1) = k-1 \iff k(2-\rho) = 1 \iff k = \frac{1}{2-\rho}.$$
Since $f$ increases before this point and decreases after it, the best integer $k$ is the integer nearest $1/(2-\rho)$, which is what the tables in parts (b) and (c) show, with the agreement improving as $\rho \to 2$.
