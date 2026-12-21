---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q68.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, suppose that $T$ is a mapping whose domain is the vector space $M_{22}$. In each part, determine whether $T$ is a linear transformation, and if so, find its kernel.

2. (a) $T(A) = (A)_{11}$
(b) $T(A) = 0_{2 \times 2}$
(c) $T(A) = cA$

## Hint

Each map is checked against $T(A+B) = T(A)+T(B)$ and $T(kA) = kT(A)$. The kernel is the set of matrices mapped to the zero matrix.

## Solution

(a) Linear: $(A+B)_{11} = (A)_{11} + (B)_{11}$ and $(kA)_{11} = k(A)_{11}$. The kernel is the set of matrices whose $(1,1)$-entry is zero, that is $\begin{bmatrix} 0 & b \\ c & d \end{bmatrix}$. It has dimension $3$ with basis
$$\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \quad \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}, \quad \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}.$$

(b) Linear: the map is constantly the zero matrix, so $T(A+B) = 0 = 0 + 0 = T(A)+T(B)$ and $T(kA) = 0 = k \cdot 0 = kT(A)$. Every matrix is mapped to zero, so the kernel is all of $M_{22}$, a space of dimension $4$.

(c) Linear for every scalar $c$: $T(A+B) = c(A+B) = cA + cB = T(A)+T(B)$ and $T(kA) = c(kA) = k(cA) = kT(A)$. If $c \ne 0$, then $cA = 0$ forces $A = 0$, so the kernel is $\{0\}$. If $c = 0$, then $T$ is the zero map and the kernel is $M_{22}$.
