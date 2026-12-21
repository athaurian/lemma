---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.18 (A Least Squares Model for Human Hearing)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1018"
question_number: 9
question_label: "T1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 710 / book p. 696)"
rubric_files: []
has_diagram: false
---

## Problem

Let $g$ be the function
$$g(t) = \frac{3+4\sin t}{5-4\cos t}$$
for $0 \le t \le 2\pi$. Use a computer to determine the Fourier coefficients
$$\begin{bmatrix} a_k \\ b_k \end{bmatrix} = \frac{1}{\pi}\int_0^{2\pi} g(t)\begin{bmatrix} \cos kt \\ \sin kt \end{bmatrix}\,dt$$
for $k = 0, 1, 2, 3, 4, 5$. From your results, make a conjecture about the general expressions for $a_k$ and $b_k$. Test your conjecture by calculating
$$\frac{1}{2}a_0 + \sum_{k=1}^{\infty}\left( a_k\cos kt + b_k\sin kt \right)$$
on the computer and see whether it converges to $g(t)$.

## Hint

Compute the first few coefficients exactly and look for powers of $1/2$. To confirm the conjecture, sum the resulting geometric series $\sum_{k\ge1} r^{k-1}e^{ikt}$ with $r = 1/2$.

## Solution

Computing the integrals for $k = 0, \ldots, 5$ gives
$$a_0 = 2, \qquad a_1 = b_1 = 1, \qquad a_2 = b_2 = \frac{1}{2}, \qquad a_k = b_k = \frac{1}{2^{k-1}} \ (k \ge 1).$$
Conjecture: $a_0 = 2$ and $a_k = b_k = 2^{1-k}$ for $k \ge 1$.

To test it, sum the series with $r = 1/2$:
$$\sum_{k=1}^{\infty} r^{k-1}e^{ikt} = \frac{e^{it}}{1-re^{it}} = \frac{e^{it} - r}{1 - 2r\cos t + r^2}.$$
For $r = 1/2$, the denominator is $5/4 - \cos t$, the real part is $(\cos t - 1/2)/(5/4-\cos t)$ and the imaginary part is $\sin t/(5/4-\cos t)$. Hence
$$1 + \sum_{k=1}^{\infty} 2^{1-k}(\cos kt + \sin kt) = 1 + \frac{\cos t - 1/2 + \sin t}{5/4 - \cos t} = \frac{3/4 + \sin t}{5/4 - \cos t} = \frac{3+4\sin t}{5-4\cos t} = g(t).$$
The conjecture is confirmed, and the series converges to $g(t)$ for every $t$.
