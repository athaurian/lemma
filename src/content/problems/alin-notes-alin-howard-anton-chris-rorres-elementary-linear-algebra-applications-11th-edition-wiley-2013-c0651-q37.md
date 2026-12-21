---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 676 / book p. 662)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 781, Answers to Exercises)"
---

## Problem

All of the results of this section can be generalized to the case where the plaintext is a binary message; that is, it is a sequence of 0's and 1's. In this case we do all of our modular arithmetic using modulus 2 rather than modulus 26. Thus, for example, $1+1=0 \pmod 2$. Suppose we want to encrypt the message $110101111$. Let us first break it into triplets to form the three vectors
$$\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix},\quad \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix},\quad \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix},$$
and let us take
$$\begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$$
as our enciphering matrix.

(a) Find the encoded message.

(b) Find the inverse modulo 2 of the enciphering matrix, and verify that it decodes your encoded message.

## Hint

Do all arithmetic modulo 2. For the inverse, find the matrix $B$ with $AB=I$ over $\mathbb{Z}_2$ (the determinant is $1$).

## Solution

(a) With $A=\begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$ and arithmetic modulo 2,
$$A\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}=\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \qquad A\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}=\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \qquad A\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}=\begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}.$$
The encoded message is $010\,110\,001$.

(b) Modulo 2, $\det A=1$, and computing the adjugate gives
$$A^{-1}=\begin{bmatrix} 0 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix}.$$
As a check,
$$AA^{-1}=\begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}\begin{bmatrix} 0 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix}=\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} \pmod 2.$$
Applying $A^{-1}$ to the triplets $010$, $110$, $001$ returns $110$, $101$, $111$, recovering the original message.

## Rubric Notes

Official answer key: (a) 010110001 (b) $A^{-1}=\begin{bmatrix} 0 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix}$ (shown in the key's stacked layout as the rows $011$, $111$, $101$).
