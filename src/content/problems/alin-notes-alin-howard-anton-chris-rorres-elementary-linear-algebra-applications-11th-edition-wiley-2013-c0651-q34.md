---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 676 / book p. 662)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 781, Answers to Exercises)"
---

## Problem

A Hill 2-cipher is intercepted that starts with the pairs
$$\text{SL HK}$$
Find the deciphering and enciphering matrices, given that the plaintext is known to start with the word ARMY.

## Hint

The known plaintext-ciphertext pairs are $\text{AR}\leftrightarrow\text{SL}$ and $\text{MY}\leftrightarrow\text{HK}$. Use them to set up matrix equations for $A$.

## Solution

From Table 1, AR $=(1,18)$, MY $=(13,25)$, SL $=(19,12)$, HK $=(8,11)$, and the ciphertext is $A$ times the plaintext pair modulo 26. Writing the pairs as rows of $P$ and $C$,
$$P=\begin{bmatrix} 1 & 18 \\ 13 & 25 \end{bmatrix}, \qquad C=\begin{bmatrix} 19 & 12 \\ 8 & 11 \end{bmatrix}, \qquad C=PA^{T}.$$
$\det P=25-234=-209\equiv 25 \pmod{26}$ and $25^{-1}=25$, so
$$P^{-1}=25\begin{bmatrix} 25 & -18 \\ -13 & 1 \end{bmatrix}=\begin{bmatrix} 625 & -450 \\ -325 & 25 \end{bmatrix}\equiv\begin{bmatrix} 1 & 18 \\ 13 & 25 \end{bmatrix} \pmod{26}.$$
Then $A^{T}=P^{-1}C$:
$$A^{T}\equiv\begin{bmatrix} 1 & 18 \\ 13 & 25 \end{bmatrix}\begin{bmatrix} 19 & 12 \\ 8 & 11 \end{bmatrix}=\begin{bmatrix} 163 & 210 \\ 447 & 431 \end{bmatrix}\equiv\begin{bmatrix} 7 & 2 \\ 5 & 15 \end{bmatrix} \pmod{26},$$
so the enciphering matrix is
$$A=\begin{bmatrix} 7 & 5 \\ 2 & 15 \end{bmatrix}.$$
Check: $A\begin{bmatrix} 1 \\ 18 \end{bmatrix}=\begin{bmatrix} 97 \\ 272 \end{bmatrix}\equiv\begin{bmatrix} 19 \\ 12 \end{bmatrix}$ (SL) and $A\begin{bmatrix} 13 \\ 25 \end{bmatrix}=\begin{bmatrix} 216 \\ 401 \end{bmatrix}\equiv\begin{bmatrix} 8 \\ 11 \end{bmatrix}$ (HK).

The deciphering matrix: $\det A=105-10=95\equiv 17$ and $17^{-1}=23$, so
$$A^{-1}=23\begin{bmatrix} 15 & -5 \\ -2 & 7 \end{bmatrix}=\begin{bmatrix} 345 & -115 \\ -46 & 161 \end{bmatrix}\equiv\begin{bmatrix} 7 & 15 \\ 6 & 5 \end{bmatrix} \pmod{26}.$$

## Rubric Notes

Official answer key: deciphering matrix $\begin{bmatrix} 7 & 15 \\ 6 & 5 \end{bmatrix}$, enciphering matrix $\begin{bmatrix} 7 & 5 \\ 2 & 15 \end{bmatrix}$
