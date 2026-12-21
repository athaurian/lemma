---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 3
question_label: "3"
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

Decode the message
$$\text{SAKNOXAOJX}$$
given that it is a Hill cipher with enciphering matrix
$$\begin{bmatrix} 4 & 1 \\ 3 & 2 \end{bmatrix}.$$

## Hint

Invert the matrix modulo 26 and multiply each ciphertext pair by the inverse.

## Solution

$\det A=8-3=5$ and $5^{-1}=21$ modulo 26 (since $5\cdot 21=105=4\cdot 26+1$), so
$$A^{-1}=21\begin{bmatrix} 2 & -1 \\ -3 & 4 \end{bmatrix}=\begin{bmatrix} 42 & -21 \\ -63 & 84 \end{bmatrix}\equiv\begin{bmatrix} 16 & 5 \\ 15 & 6 \end{bmatrix} \pmod{26}.$$
Decoding pair by pair ($S=19$, $A=1$, $K=11$, $N=14$, $O=15$, $X=24$, $J=10$):

| cipher pair | $A^{-1}\mathbf{c} \bmod 26$ | letters |
| --- | --- | --- |
| SA $=(19,1)$ | $(23,5)$ | WE |
| KN $=(11,14)$ | $(12,15)$ | LO |
| OX $=(15,24)$ | $(22,5)$ | VE |
| AO $=(1,15)$ | $(13,1)$ | MA |
| JX $=(10,24)$ | $(20,8)$ | TH |

The message is WE LOVE MATH.

## Rubric Notes

Official answer key: WE LOVE MATH
