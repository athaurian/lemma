---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 6
question_label: "6"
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

Decode the following Hill 3-cipher if the first nine plaintext letters are IHAVECOME:
$$\text{HPAFQGGDUGDDHPGODYNOR}$$

## Hint

The known plaintext gives three plaintext-ciphertext triples. With $C=PA^{T}$ (rows are transposed vectors), compute $A^{T}=P^{-1}C$, then decode with $A^{-1}$.

## Solution

From Table 1: IHA $=(9,8,1)$, VEC $=(22,5,3)$, OME $=(15,13,5)$, and the ciphertext triples are HPA $=(8,16,1)$, FQG $=(6,17,7)$, GDU $=(7,4,21)$.

With rows $P=\begin{bmatrix} 9 & 8 & 1 \\ 22 & 5 & 3 \\ 15 & 13 & 5 \end{bmatrix}$ and $C=\begin{bmatrix} 8 & 16 & 1 \\ 6 & 17 & 7 \\ 7 & 4 & 21 \end{bmatrix}$ we have $C=PA^{T}$. Here $\det P=7$ and $7^{-1}=15$, so
$$P^{-1}\equiv\begin{bmatrix} 4 & 3 & 19 \\ 13 & 4 & 21 \\ 21 & 3 & 19 \end{bmatrix} \pmod{26},$$
and
$$A^{T}=P^{-1}C\equiv\begin{bmatrix} 17 & 21 & 2 \\ 17 & 18 & 2 \\ 5 & 21 & 19 \end{bmatrix} \pmod{26}, \qquad A=\begin{bmatrix} 17 & 17 & 5 \\ 21 & 18 & 21 \\ 2 & 2 & 19 \end{bmatrix}.$$
The inverse modulo 26 is
$$A^{-1}\equiv\begin{bmatrix} 4 & 9 & 15 \\ 15 & 17 & 6 \\ 24 & 0 & 17 \end{bmatrix}.$$
Applying it to the seven ciphertext triples HPA, FQG, GDU, GDD, HPG, ODY, NOR gives
$$\text{IHA VEC OME TOB URY CAE SAR},$$
that is, I HAVE COME TO BURY CAESAR.

## Rubric Notes

Official answer key: I HAVE COME TO BURY CAESAR
