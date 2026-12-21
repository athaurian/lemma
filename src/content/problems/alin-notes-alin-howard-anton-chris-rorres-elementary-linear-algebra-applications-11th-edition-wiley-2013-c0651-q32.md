---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 676 / book p. 662)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 781, Answers to Exercises)"
---

## Problem

In each part determine whether the matrix is invertible modulo 26. If so, find its inverse modulo 26 and check your work by verifying that $AA^{-1}=A^{-1}A=I \pmod{26}$.

(a) $A=\begin{bmatrix} 9 & 1 \\ 7 & 2 \end{bmatrix}$ (b) $A=\begin{bmatrix} 3 & 1 \\ 5 & 3 \end{bmatrix}$ (c) $A=\begin{bmatrix} 8 & 11 \\ 1 & 9 \end{bmatrix}$

(d) $A=\begin{bmatrix} 2 & 1 \\ 1 & 7 \end{bmatrix}$ (e) $A=\begin{bmatrix} 3 & 1 \\ 6 & 2 \end{bmatrix}$ (f) $A=\begin{bmatrix} 1 & 8 \\ 1 & 3 \end{bmatrix}$

## Hint

By Corollary 10.14.4 a $2\times 2$ matrix is invertible modulo 26 exactly when the residue of its determinant modulo 26 is divisible by neither 2 nor 13. For the inverse use $A^{-1}=(ad-bc)^{-1}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.

## Solution

(a) $\det=18-7=11$. Since $\gcd(11,26)=1$, $A$ is invertible. $11^{-1}=19$ because $11\cdot 19=209=8\cdot 26+1$, so
$$A^{-1}=19\begin{bmatrix} 2 & -1 \\ -7 & 9 \end{bmatrix}=\begin{bmatrix} 38 & -19 \\ -133 & 171 \end{bmatrix}\equiv\begin{bmatrix} 12 & 7 \\ 23 & 15 \end{bmatrix} \pmod{26}.$$
(b) $\det=9-5=4$, which shares the factor $2$ with $26$. Not invertible.
(c) $\det=72-11=61\equiv 9 \pmod{26}$. Since $\gcd(9,26)=1$, $A$ is invertible. $9^{-1}=3$, so
$$A^{-1}=3\begin{bmatrix} 9 & -11 \\ -1 & 8 \end{bmatrix}=\begin{bmatrix} 27 & -33 \\ -3 & 24 \end{bmatrix}\equiv\begin{bmatrix} 1 & 19 \\ 23 & 24 \end{bmatrix} \pmod{26}.$$
(d) $\det=14-1=13$, which shares the factor $13$ with $26$. Not invertible.
(e) $\det=6-6=0$. Not invertible.
(f) $\det=3-8=-5\equiv 21 \pmod{26}$. Since $\gcd(21,26)=1$, $A$ is invertible. $21^{-1}=5$ because $21\cdot 5=105=4\cdot 26+1$, so
$$A^{-1}=5\begin{bmatrix} 3 & -8 \\ -1 & 1 \end{bmatrix}=\begin{bmatrix} 15 & -40 \\ -5 & 5 \end{bmatrix}\equiv\begin{bmatrix} 15 & 12 \\ 21 & 5 \end{bmatrix} \pmod{26}.$$

## Rubric Notes

Official answer key: (a) $A^{-1}=\begin{bmatrix} 12 & 7 \\ 23 & 15 \end{bmatrix}$ (b) Not invertible (c) $A^{-1}=\begin{bmatrix} 1 & 19 \\ 23 & 24 \end{bmatrix}$ (d) Not invertible (e) Not invertible (f) $A^{-1}=\begin{bmatrix} 15 & 12 \\ 21 & 5 \end{bmatrix}$
