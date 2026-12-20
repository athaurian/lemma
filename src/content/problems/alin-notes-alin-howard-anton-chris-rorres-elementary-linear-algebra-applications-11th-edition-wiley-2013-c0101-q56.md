---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, solve the matrix equation for $X$.

(a) $X \begin{bmatrix} -1 & 0 & 1 \\ 1 & 1 & 0 \\ 3 & 1 & -1 \end{bmatrix} = \begin{bmatrix} 1 & 2 & 0 \\ -3 & 1 & 5 \end{bmatrix}$

(b) $X \begin{bmatrix} 1 & -1 & 2 \\ 3 & 0 & 1 \end{bmatrix} = \begin{bmatrix} -5 & -1 & 0 \\ 6 & -3 & 7 \end{bmatrix}$

(c) $\begin{bmatrix} 3 & 1 \\ -1 & 2 \end{bmatrix} X - X \begin{bmatrix} 1 & 4 \\ 2 & 0 \end{bmatrix} = \begin{bmatrix} 2 & -2 \\ 5 & 4 \end{bmatrix}$

## Hint

In (a) the coefficient matrix is invertible, so multiply on the right by its inverse. In (b) it is not square: use a right inverse. In (c) write $X = \begin{bmatrix} u & v \\ w & q \end{bmatrix}$ and match entries.

## Solution

(a) The matrix $M = \begin{bmatrix} -1 & 0 & 1 \\ 1 & 1 & 0 \\ 3 & 1 & -1 \end{bmatrix}$ has $\det M = -1$, and

$$M^{-1} = \begin{bmatrix} 1 & -1 & 1 \\ -1 & 2 & -1 \\ 2 & -1 & 1 \end{bmatrix}.$$

So

$$X = \begin{bmatrix} 1 & 2 & 0 \\ -3 & 1 & 5 \end{bmatrix} M^{-1} = \begin{bmatrix} -1 & 3 & -1 \\ 6 & 0 & 1 \end{bmatrix}.$$

(b) Here $M = \begin{bmatrix} 1 & -1 & 2 \\ 3 & 0 & 1 \end{bmatrix}$ is $2 \times 3$ with independent rows, so $MM^T = \begin{bmatrix} 6 & 5 \\ 5 & 10 \end{bmatrix}$ is invertible and $M^T(MM^T)^{-1}$ is a right inverse of $M$. Then

$$X = \begin{bmatrix} -5 & -1 & 0 \\ 6 & -3 & 7 \end{bmatrix} M^T (MM^T)^{-1} = \begin{bmatrix} -4 & -15 \\ 23 & 25 \end{bmatrix} \cdot \frac{1}{35}\begin{bmatrix} 10 & -5 \\ -5 & 6 \end{bmatrix} = \begin{bmatrix} 1 & -2 \\ 3 & 1 \end{bmatrix}.$$

(c) Let $X = \begin{bmatrix} u & v \\ w & q \end{bmatrix}$. Then

$$\begin{bmatrix} 3 & 1 \\ -1 & 2 \end{bmatrix} X - X \begin{bmatrix} 1 & 4 \\ 2 & 0 \end{bmatrix} = \begin{bmatrix} 2u - 2v + w & -4u + 3v + q \\ -u + w - 2q & -v - 4w + 2q \end{bmatrix}.$$

Matching entries with $\begin{bmatrix} 2 & -2 \\ 5 & 4 \end{bmatrix}$ gives

$$\begin{aligned} 2u - 2v + w &= 2 \\ -4u + 3v + q &= -2 \\ -u + w - 2q &= 5 \\ -v - 4w + 2q &= 4 \end{aligned}$$

Solving this system yields $u = -\frac{113}{37}$, $v = -\frac{160}{37}$, $w = -\frac{20}{37}$ and $q = -\frac{46}{37}$, so

$$X = \begin{bmatrix} -\frac{113}{37} & -\frac{160}{37} \\ -\frac{20}{37} & -\frac{46}{37} \end{bmatrix}.$$

## Rubric Notes

Official answer key: (a) $\begin{bmatrix} -1 & 3 & -1 \\ 6 & 0 & 1 \end{bmatrix}$ (b) $\begin{bmatrix} 1 & -2 \\ 3 & 1 \end{bmatrix}$ (c) $\begin{bmatrix} -113/37 & -160/37 \\ -20/37 & -46/37 \end{bmatrix}$
