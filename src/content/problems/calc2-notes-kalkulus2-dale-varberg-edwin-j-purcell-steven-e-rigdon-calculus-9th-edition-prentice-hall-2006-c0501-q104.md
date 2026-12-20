---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q104"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 64
question_label: "9.9 Exercise 64"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

Recall that the Second Derivative Test for Local Extrema (Section 3.3) does not apply when $f''(c)=0$. Prove the following generalization, which may help determine a maximum or a minimum when $f''(c)=0$. Suppose that

$$f'(c)=f''(c)=f'''(c)=\cdots=f^{(n)}(c)=0$$

where $n$ is odd and $f^{(n+1)}(x)$ is continuous near $c$.

1. If $f^{(n+1)}(c)<0$, then $f(c)$ is a local maximum value.
2. If $f^{(n+1)}(c)>0$, then $f(c)$ is a local minimum value.

Test this result on $f(x)=x^4$.

## Hint

Apply Taylor's formula of order $n$ at $c$. All terms through order $n$ vanish, leaving $f(c+h)-f(c)=\frac{f^{(n+1)}(\xi)}{(n+1)!}h^{n+1}$ with $\xi$ between $c$ and $c+h$.

## Solution

Because $n$ is odd, $n+1$ is even and $h^{n+1}>0$ for $h\neq 0$. Taylor's formula based at $c$ gives, since the derivatives up to order $n$ vanish at $c$,

$$f(c+h)=f(c)+\frac{f^{(n+1)}(\xi)}{(n+1)!}h^{n+1}$$

with $\xi$ between $c$ and $c+h$.

1. If $f^{(n+1)}(c)<0$, then by continuity $f^{(n+1)}<0$ near $c$, so for small $h\neq 0$,
$$f(c+h)-f(c)=\frac{f^{(n+1)}(\xi)}{(n+1)!}h^{n+1}<0.$$
Hence $f(c)$ is a local maximum.

2. If $f^{(n+1)}(c)>0$, the same argument gives $f(c+h)-f(c)>0$ for small $h\neq 0$, so $f(c)$ is a local minimum.

Test on $f(x)=x^4$: $f'(x)=4x^3$, $f''(x)=12x^2$, $f'''(x)=24x$ all vanish at $c=0$, so $n=3$ is odd, and $f^{(4)}(0)=24>0$. By part 2, $f(0)=0$ is a local minimum, which agrees with the graph of $x^4$.
