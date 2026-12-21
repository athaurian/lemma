---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q41.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 676 / book p. 662)"
rubric_files: []
---

## Problem

(a) If $A$ is the enciphering matrix of a Hill $n$-cipher, show that
$$A^{-1}=(C^{-1}P)^{T} \pmod{26}$$
where $C$ and $P$ are the matrices defined in Theorem 10.14.5.

(b) Instead of using Theorem 10.14.5 as in the text, find the deciphering matrix $A^{-1}$ of Example 8 by using the result in part (a) and Equation (2) to compute $C^{-1}$. [Note: Although this method is practical for Hill 2-ciphers, Theorem 10.14.5 is more efficient for Hill $n$-ciphers with $n>2$.]

## Hint

Part (a) is a transpose of $P=C(A^{-1})^{T}$. For (b), invert $C$ modulo 26 with Equation (2).

## Solution

(a) From $P=C(A^{-1})^{T}$ (Exercise 10), multiply on the left by $C^{-1}$:
$$C^{-1}P=(A^{-1})^{T},$$
and transposing gives $A^{-1}=(C^{-1}P)^{T}$.

(b) In Example 8 the known plaintext DEAR gives $P=\begin{bmatrix} 4 & 5 \\ 1 & 18 \end{bmatrix}$ and the ciphertext gives $C=\begin{bmatrix} 9 & 15 \\ 19 & 2 \end{bmatrix}$. Here $\det C=18-285=-267\equiv 19 \pmod{26}$ and $19^{-1}=11$, so by Equation (2)
$$C^{-1}=11\begin{bmatrix} 2 & -15 \\ -19 & 9 \end{bmatrix}=\begin{bmatrix} 22 & -165 \\ -209 & 99 \end{bmatrix}\equiv\begin{bmatrix} 22 & 17 \\ 25 & 21 \end{bmatrix} \pmod{26}.$$
Then
$$C^{-1}P\equiv\begin{bmatrix} 22 & 17 \\ 25 & 21 \end{bmatrix}\begin{bmatrix} 4 & 5 \\ 1 & 18 \end{bmatrix}=\begin{bmatrix} 105 & 416 \\ 121 & 503 \end{bmatrix}\equiv\begin{bmatrix} 1 & 0 \\ 17 & 9 \end{bmatrix} \pmod{26},$$
so
$$A^{-1}=(C^{-1}P)^{T}=\begin{bmatrix} 1 & 17 \\ 0 & 9 \end{bmatrix},$$
which agrees with the deciphering matrix computed in the text.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q41.py` recomputes $C^{-1}$ and $A^{-1}$ and checks that $A^{-1}$ deciphers the intercepted message of Example 8 to DEAR IKE SEND TANKS.
