---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 676 / book p. 662)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 781, Answers to Exercises)"
---

## Problem

Decode the following Hill 2-cipher if the last four plaintext letters are known to be ATOM.
$$\text{LNGIHGYBVRENJYQO}$$

## Hint

The last four plaintext letters give the pairs $\text{AT}\leftrightarrow\text{JY}$ and $\text{OM}\leftrightarrow\text{QO}$. Use Theorem 10.14.5, or solve $P=C(A^{-1})^{T}$ for $A^{-1}$.

## Solution

From Table 1, AT $=(1,20)$, OM $=(15,13)$ and the corresponding ciphertext pairs are JY $=(10,25)$, QO $=(17,15)$. With rows $P=\begin{bmatrix} 1 & 20 \\ 15 & 13 \end{bmatrix}$ and $C=\begin{bmatrix} 10 & 25 \\ 17 & 15 \end{bmatrix}$ we have $P=C(A^{-1})^{T}$, hence
$$(A^{-1})^{T}=C^{-1}P.$$
$\det C=150-425=-275\equiv 11 \pmod{26}$ and $11^{-1}=19$, so
$$C^{-1}=19\begin{bmatrix} 15 & -25 \\ -17 & 10 \end{bmatrix}=\begin{bmatrix} 285 & -475 \\ -323 & 190 \end{bmatrix}\equiv\begin{bmatrix} 25 & 19 \\ 15 & 8 \end{bmatrix} \pmod{26}.$$
Then
$$C^{-1}P\equiv\begin{bmatrix} 25 & 19 \\ 15 & 8 \end{bmatrix}\begin{bmatrix} 1 & 20 \\ 15 & 13 \end{bmatrix}=\begin{bmatrix} 310 & 747 \\ 135 & 404 \end{bmatrix}\equiv\begin{bmatrix} 24 & 19 \\ 5 & 14 \end{bmatrix} \pmod{26},$$
so
$$A^{-1}=\begin{bmatrix} 24 & 5 \\ 19 & 14 \end{bmatrix}, \qquad A=\begin{bmatrix} 2 & 3 \\ 1 & 22 \end{bmatrix}.$$
Decoding each pair of the ciphertext with $A^{-1}$ gives
$$\text{TH EY SP LI TT HE AT OM}$$
that is, THEY SPLIT THE ATOM.

## Rubric Notes

Official answer key: THEY SPLIT THE ATOM
