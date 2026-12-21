---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.8 (Forest Management)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex108"
question_number: 8
question_label: "T2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 609 / book p. 595)"
rubric_files: []
has_diagram: false
---

## Problem

A particular forest has growth parameters given by
$$g_i = \frac{1}{2^i}$$
for $i = 1, 2, 3, \ldots, n-1$, where $n$ (the total number of height classes) can be chosen as large as needed. Suppose that the value of a tree in the $k$th height interval is given by
$$p_k = a(k-1)^\rho$$
where $a$ is a constant (in dollars) and $\rho$ is a parameter satisfying $1 \le \rho$.

(a) Show that the yield $Yld_k$ is given by
$$Yld_k = \frac{a(k-1)^\rho s}{2^k - 2}.$$

(b) For $\rho = 1, 2, 3, 4, 5, 6, 7, 8, 9, 10$ use a computer to determine the class number that should be completely harvested in order to obtain an optimal yield, and determine the optimal sustainable yield in each case. Make sure that you allow $k$ to take on only integer values in your calculations.

(c) Compare the values of $k$ determined in part (b) to $1 + \rho/\ln(2)$ and use some calculus to explain why
$$k \simeq 1 + \frac{\rho}{\ln(2)}.$$

## Hint

Since $1/g_i = 2^i$, the denominator in Equation (18) is $2 + 4 + \cdots + 2^{k-1} = 2^k - 2$. Maximize $\ln f(k) = \rho\ln(k-1) - \ln(2^k - 2)$ and note that $2^k/(2^k - 2) \approx 1$ for large $k$.

## Solution

**(a)** With $g_i = 1/2^i$ we have $1/g_i = 2^i$, so
$$\frac{1}{g_1} + \frac{1}{g_2} + \cdots + \frac{1}{g_{k-1}} = 2 + 2^2 + \cdots + 2^{k-1} = 2^k - 2.$$
Equation (18) gives
$$Yld_k = \frac{a(k-1)^\rho s}{2^k - 2}.$$

**(b)** The constants $as$ do not affect which $k$ maximizes $Yld_k$, so we compare $f(k) = (k-1)^\rho/(2^k - 2)$ over integers $k \ge 2$. The results are:

| $\rho$ | $k$ | optimal $Yld_k$ | $1 + \rho/\ln 2$ |
| --- | --- | --- | --- |
| 1 | 2 | $0.5000\,as$ | 2.44 |
| 2 | 3 | $0.6667\,as$ | 3.89 |
| 3 | 5 | $2.1333\,as$ | 5.33 |
| 4 | 7 | $10.2857\,as$ | 6.77 |
| 5 | 8 | $66.1693\,as$ | 8.21 |
| 6 | 10 | $520.0010\,as$ | 9.66 |
| 7 | 11 | $4887.5855\,as$ | 11.10 |
| 8 | 13 | $52500.8176\,as$ | 12.54 |
| 9 | 14 | $647326.2955\,as$ | 13.98 |
| 10 | 15 | $8827890.3429\,as$ | 15.43 |

**(c)** The table shows $k$ tracking $1 + \rho/\ln 2$. For a continuous explanation, maximize
$$\ln f(k) = \rho\ln(k-1) - \ln(2^k - 2).$$
The derivative is
$$\frac{\rho}{k-1} - \frac{2^k\ln 2}{2^k - 2} = 0.$$
For large $k$ the fraction $2^k/(2^k - 2)$ is close to $1$, so the equation is approximately
$$\frac{\rho}{k-1} = \ln 2 \iff k \simeq 1 + \frac{\rho}{\ln 2}.$$
The exact maximizing integer is the one nearest this value, which is what the table records.
