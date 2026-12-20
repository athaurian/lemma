---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q039"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 86
question_label: "7.2 Exercise 86"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 402)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $P_n(x)$ is a polynomial of degree $n$, show that

$$\int e^x P_n(x)\,dx = e^x\sum_{j=0}^{n}(-1)^j\frac{d^j P_n(x)}{dx^j}$$

## Hint

Induct on the degree, using $\int e^x P_n(x)\,dx = e^xP_n(x) - \int e^x P_n'(x)\,dx$.

## Solution

We prove the identity by induction on $n$ (understanding an additive constant on both sides).

For $n = 0$, $P_0$ is constant and $\int e^xP_0\,dx = e^xP_0$.

Assume the formula for polynomials of degree $n - 1$ and let $P_n$ have degree $n$. Integrate by parts with $u = P_n(x)$, $dv = e^xdx$:

$$\int e^xP_n(x)\,dx = e^xP_n(x) - \int e^xP_n'(x)\,dx.$$

Since $P_n'$ has degree $n - 1$, the induction hypothesis gives

$$\int e^xP_n'(x)\,dx = e^x\sum_{j=0}^{n-1}(-1)^j\frac{d^j}{dx^j}P_n'(x) = e^x\sum_{j=0}^{n-1}(-1)^jP_n^{(j+1)}(x).$$

Therefore

$$\int e^xP_n(x)\,dx = e^xP_n(x) - e^x\sum_{j=1}^{n}(-1)^{j-1}P_n^{(j)}(x) = e^x\sum_{j=0}^{n}(-1)^jP_n^{(j)}(x),$$

since $P_n^{(n+1)} = 0$ ends the sum at $j = n$.

$$\boxed{\int e^x P_n(x)\,dx = e^x\sum_{j=0}^{n}(-1)^j\frac{d^j P_n(x)}{dx^j} + C}$$

