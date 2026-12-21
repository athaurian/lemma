---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 15
question_label: "T1"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q29.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 665 / book p. 651)"
rubric_files: []
---

## Problem

The methods of Exercise 4 show that for the cat map, $\Pi(p)$ is the smallest integer satisfying the equation
$$\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}^{\Pi(p)} \bmod p=\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
This suggests that one way to determine $\Pi(p)$ is to compute
$$\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}^{n} \bmod p$$
starting with $n=1$ and stopping when this produces the identity matrix. Use this idea to compute $\Pi(p)$ for $p=2,3,\ldots,10$. Compare your results to the formulas given in Exercise 1, if they apply. What can you conjecture about
$$\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}^{\Pi(p)/2} \bmod p$$
when $\Pi(p)$ is even?

## Hint

Compute the powers of $C=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$ modulo each $p$ until the identity appears. For the conjecture, look at what a matrix whose square is the identity can be.

## Solution

Computing $C^{n} \bmod p$ until the identity appears gives

| $p$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\Pi(p)$ | 3 | 4 | 3 | 10 | 12 | 8 | 6 | 12 | 30 |

These agree with Exercise 1: $p=5$ ($\Pi=10=2p$) and $p=10=2\cdot 5$ ($\Pi=30=3p$) and $p=6=6\cdot 5^{0}$ ($\Pi=12=2p$) fall under cases (i) and (ii), and the others satisfy $\Pi(p)\le 12p/7$ as in case (iii).

When $\Pi(p)$ is even, $C^{\Pi(p)/2}$ is a matrix whose square is the identity modulo $p$, so it is a scalar matrix $cI$ with $c^{2}\equiv 1 \pmod p$. For prime $p$ this forces $c=\pm 1$, and $c=1$ would contradict the minimality of $\Pi(p)$. Hence:

**Conjecture.** If $p$ is prime and $\Pi(p)$ is even, then $\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}^{\Pi(p)/2}\equiv -I \pmod p$.

The primality hypothesis is needed: for $p=8$, $\Pi(8)=6$ and $C^{3}\equiv 5I \pmod 8$, with $5^{2}=25\equiv 1 \pmod 8$ but $5\not\equiv -1$.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q29.py` recomputes the table and checks the scalar-involution property.
