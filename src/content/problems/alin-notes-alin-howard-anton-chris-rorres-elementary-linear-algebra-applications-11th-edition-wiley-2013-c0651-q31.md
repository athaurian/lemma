---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 1
question_label: "1"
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

Obtain the Hill cipher of the message
$$\text{DARK NIGHT}$$
for each of the following enciphering matrices:
$$\text{(a)}\ \begin{bmatrix} 1 & 3 \\ 2 & 1 \end{bmatrix} \qquad \text{(b)}\ \begin{bmatrix} 4 & 3 \\ 1 & 2 \end{bmatrix}$$

## Hint

Use Table 1 ($A=1,\ldots,Y=25$, $Z=0$), split the message into pairs, pad the last pair with a dummy letter, and multiply each pair by the matrix modulo 26.

## Solution

From Table 1, D=4, A=1, R=18, K=11, N=14, I=9, G=7, H=8, T=20. The message has nine letters, so the last T is paired with a dummy letter. The answer key's ciphertext corresponds to padding with T, giving the pairs DA, RK, NI, GH, TT.

(a) With $A=\begin{bmatrix} 1 & 3 \\ 2 & 1 \end{bmatrix}$:

| pair | $A\mathbf{p} \bmod 26$ | letters |
| --- | --- | --- |
| DA $=(4,1)$ | $(7,9)$ | GI |
| RK $=(18,11)$ | $(25,21)$ | YU |
| NI $=(14,9)$ | $(15,11)$ | OK |
| GH $=(7,8)$ | $(5,22)$ | EV |
| TT $=(20,20)$ | $(2,8)$ | BH |

Ciphertext: GIYUOKEVBH.

(b) With $A=\begin{bmatrix} 4 & 3 \\ 1 & 2 \end{bmatrix}$:

| pair | $A\mathbf{p} \bmod 26$ | letters |
| --- | --- | --- |
| DA $=(4,1)$ | $(19,6)$ | SF |
| RK $=(18,11)$ | $(1,14)$ | AN |
| NI $=(14,9)$ | $(5,6)$ | EF |
| GH $=(7,8)$ | $(0,23)$ | ZW |
| TT $=(20,20)$ | $(10,8)$ | JH |

Ciphertext: SFANEFZWJH.

## Rubric Notes

Official answer key: (a) GIYUOKEVBH (b) SFANEFZWJH
