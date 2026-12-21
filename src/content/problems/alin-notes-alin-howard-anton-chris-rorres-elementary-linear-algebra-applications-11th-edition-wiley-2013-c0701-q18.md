---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.18 (A Least Squares Model for Human Hearing)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1018"
question_number: 10
question_label: "T2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 710 / book p. 696)"
rubric_files: []
has_diagram: false
---

## Problem

Let $g$ be the function
$$g(t) = e^{\cos t}\left[ \cos(\sin t) + \sin(\sin t) \right]$$
for $0 \le t \le 2\pi$. Use a computer to determine the Fourier coefficients
$$\begin{bmatrix} a_k \\ b_k \end{bmatrix} = \frac{1}{\pi}\int_0^{2\pi} g(t)\begin{bmatrix} \cos kt \\ \sin kt \end{bmatrix}\,dt$$
for $k = 0, 1, 2, 3, 4, 5$. From your results, make a conjecture about the general expressions for $a_k$ and $b_k$. Test your conjecture by calculating
$$\frac{1}{2}a_0 + \sum_{k=1}^{\infty}\left( a_k\cos kt + b_k\sin kt \right)$$
on the computer and see whether it converges to $g(t)$.

## Hint

Recognize $g(t) = \operatorname{Re}\left( e^{e^{it}} \right) + \operatorname{Im}\left( e^{e^{it}} \right)$ and expand $e^{e^{it}}$ as a Maclaurin series in $e^{it}$.

## Solution

The computed coefficients are
$$a_0 = 2, \qquad a_1 = b_1 = 1, \qquad a_2 = b_2 = \frac{1}{2}, \qquad a_3 = b_3 = \frac{1}{6}, \qquad a_4 = b_4 = \frac{1}{24}, \qquad a_5 = b_5 = \frac{1}{120},$$
so the conjecture is $a_0 = 2$ and $a_k = b_k = 1/k!$ for $k \ge 1$.

To test it, note that
$$e^{e^{it}} = \sum_{m=0}^{\infty}\frac{e^{imt}}{m!} = \sum_{m=0}^{\infty}\frac{\cos mt + i\sin mt}{m!},$$
so
$$e^{\cos t}\cos(\sin t) = \operatorname{Re}\left( e^{e^{it}} \right) = \sum_{m=0}^{\infty}\frac{\cos mt}{m!}, \qquad e^{\cos t}\sin(\sin t) = \operatorname{Im}\left( e^{e^{it}} \right) = \sum_{m=0}^{\infty}\frac{\sin mt}{m!}.$$
Adding,
$$g(t) = 1 + \sum_{m=1}^{\infty}\frac{\cos mt + \sin mt}{m!} = \frac{1}{2}\cdot 2 + \sum_{m=1}^{\infty}\left( \frac{1}{m!}\cos mt + \frac{1}{m!}\sin mt \right),$$
which is exactly the conjectured series and converges to $g(t)$ for every $t$.
