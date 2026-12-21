---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.7 (Leontief Economic Models)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex107"
question_number: 11
question_label: "T2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 601 / book p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

Consider an open production model having $n$ industries with $n > 1$. In order to produce \$1 of its own output, the $j$th industry must spend \$(1/n) for the output of the $i$th industry (for all $i \neq j$), but the $j$th industry (for all $j = 1, 2, 3, \ldots, n$) spends nothing for its own output. Construct the consumption matrix $C_n$, show that it is productive, and determine an expression for $(I_n - C_n)^{-1}$. In determining an expression for $(I_n - C_n)^{-1}$, use a computer to study the cases when $n = 2, 3, 4$, and $5$; then make a conjecture and prove your conjecture to be true.

[Hint: If $F_n = [1]_{n\times n}$ (i.e., the $n \times n$ matrix with every entry equal to $1$), first show that $F_n^2 = nF_n$ and then express your value of $(I_n - C_n)^{-1}$ in terms of $n$, $I_n$, and $F_n$.]

## Hint

Every off-diagonal entry of $C_n$ is $1/n$ and every diagonal entry is $0$, so $C_n = \frac{1}{n}(F_n - I_n)$ with $F_n$ the all-ones matrix. Use $F_n^2 = nF_n$ to test the guess $(I_n - C_n)^{-1} = aI_n + bF_n$.

## Solution

**The consumption matrix.** Industry $j$ spends $1/n$ on each of the other $n - 1$ industries and nothing on itself, so
$$C_n = \begin{bmatrix} 0 & 1/n & \cdots & 1/n \\ 1/n & 0 & \cdots & 1/n \\ \vdots & \vdots & \ddots & \vdots \\ 1/n & 1/n & \cdots & 0 \end{bmatrix} = \frac{1}{n}(F_n - I_n),$$
where $F_n$ is the $n \times n$ matrix with every entry equal to $1$.

**Productivity.** Every column sum of $C_n$ equals $(n-1)/n < 1$, so $C_n$ is productive by Corollary 10.7.5. Equivalently, the inverse computed below is nonnegative.

**The inverse.** First, $F_n^2 = nF_n$: the $(i,j)$ entry of $F_n^2$ is $\sum_{k=1}^n 1 \cdot 1 = n$. Now
$$I_n - C_n = I_n - \frac{1}{n}(F_n - I_n) = \left(1 + \frac{1}{n}\right)I_n - \frac{1}{n}F_n = \frac{n+1}{n}I_n - \frac{1}{n}F_n.$$
Guess an inverse of the form $aI_n + bF_n$. Using $F_n^2 = nF_n$,
$$(aI_n + bF_n)\left(\frac{n+1}{n}I_n - \frac{1}{n}F_n\right) = a\frac{n+1}{n}I_n + \left(b\frac{n+1}{n} - \frac{a}{n} - b\right)F_n = a\frac{n+1}{n}I_n + \frac{b - a}{n}F_n.$$
This equals $I_n$ exactly when $a = \frac{n}{n+1}$ and $b = a = \frac{n}{n+1}$. Therefore
$$(I_n - C_n)^{-1} = \frac{n}{n+1}(I_n + F_n).$$
As a check for $n = 2$: $C_2 = \begin{bmatrix} 0 & 1/2 \\ 1/2 & 0 \end{bmatrix}$ and $(I_2 - C_2)^{-1} = \frac{2}{3}\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 4/3 & 2/3 \\ 2/3 & 4/3 \end{bmatrix}$, which is the formula. The same formula reproduces the computer solutions for $n = 3, 4, 5$, and it is nonnegative, so $C_n$ is productive. The verification script checks the inverse identity for several values of $n$.
