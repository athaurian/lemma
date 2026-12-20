---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q133"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 33
question_label: "7.3 Exercise 33"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q133.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f(x) = \sum_{n=1}^{N} a_n\sin(nx)$. Use Example 6 to show each of the following for a positive integer $m$.

(a) $\dfrac{1}{\pi}\displaystyle\int_{-\pi}^{\pi} f(x)\sin(mx)\,dx = a_m$ if $m \le N$, and $0$ if $m > N$.

(b) $\dfrac{1}{\pi}\displaystyle\int_{-\pi}^{\pi} f^{2}(x)\,dx = \sum_{n=1}^{N} a_n^{2}$.

Note: Integrals of this type occur in a subject called Fourier series, which has applications to heat, vibrating strings, and other physical phenomena.

## Hint

Use the orthogonality relation $\int_{-\pi}^{\pi}\sin(nx)\sin(mx)\,dx = \pi\,\delta_{nm}$.

## Solution

For positive integers $n,m$,

$$\int_{-\pi}^{\pi}\sin(nx)\sin(mx)\,dx = \pi\,\delta_{nm},$$

which follows from $\sin(nx)\sin(mx) = \frac{\cos(n-m)x-\cos(n+m)x}{2}$ together with Exercise 29.

(a) Substituting the definition of $f$ and integrating term by term,

$$\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\sin(mx)\,dx = \frac{1}{\pi}\sum_{n=1}^{N}a_n\int_{-\pi}^{\pi}\sin(nx)\sin(mx)\,dx = \frac{1}{\pi}\sum_{n=1}^{N}a_n\pi\,\delta_{nm}.$$

If $m \le N$ only the term $n = m$ remains, and the value is $a_m$. If $m > N$ every $\delta_{nm}$ is zero, and the value is $0$.

(b) Squaring $f$ and integrating term by term,

$$\frac{1}{\pi}\int_{-\pi}^{\pi}f^{2}(x)\,dx = \frac{1}{\pi}\sum_{n=1}^{N}\sum_{k=1}^{N}a_na_k\int_{-\pi}^{\pi}\sin(nx)\sin(kx)\,dx = \frac{1}{\pi}\sum_{n=1}^{N}\sum_{k=1}^{N}a_na_k\pi\,\delta_{nk} = \sum_{n=1}^{N}a_n^{2}.$$

$$\boxed{\text{(a) } \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(mx)\,dx = a_m \text{ for } m \le N \text{ and } 0 \text{ for } m > N, \qquad \text{(b) } \frac{1}{\pi}\int_{-\pi}^{\pi} f^{2}(x)\,dx = \sum_{n=1}^{N} a_n^{2}}$$
