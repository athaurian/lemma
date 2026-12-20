---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q617
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

Let $n! = n(n - 1)(n - 2)\cdots 3\cdot 2\cdot 1$. Thus, $4! = 4\cdot 3\cdot 2\cdot 1 = 24$ and $5! = 5\cdot 4\cdot 3\cdot 2\cdot 1$. We give $n!$ the name $n$ **factorial**. Show that $D_x^n(x^n) = n!$.

## Hint

Differentiate $x^n$ step by step and watch how the exponent and the multiplying factor change together.

## Solution

Compute the first few derivatives of $x^n$:

$$D_x(x^n) = nx^{n-1}, \quad D_x^2(x^n) = n(n-1)x^{n-2}, \quad D_x^3(x^n) = n(n-1)(n-2)x^{n-3}$$

Each differentiation lowers the exponent by one and multiplies by the current exponent. After $k$ differentiations, for $1 \le k \le n$:

$$D_x^k(x^n) = n(n-1)\cdots(n-k+1)\,x^{n-k}$$

Prove this by induction on $k$. The case $k = 1$ is $D_x(x^n) = nx^{n-1}$. If the formula is true for $k$, then

$$D_x^{k+1}(x^n) = D_x\left[n(n-1)\cdots(n-k+1)x^{n-k}\right] = n(n-1)\cdots(n-k)x^{n-k-1}$$

Taking $k = n$ gives

$$D_x^n(x^n) = n(n-1)\cdots 2\cdot 1 \cdot x^0 = n!$$

because $x^0 = 1$. The answer is the product of the exponents $n, n-1, \ldots, 1$, which is exactly $n!$. One more differentiation gives $D_x^{n+1}(x^n) = 0$.
