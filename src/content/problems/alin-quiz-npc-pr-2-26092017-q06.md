---
id: "alin-quiz-npc-pr-2-26092017-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 2 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-2-26092017"
question_number: 6
question_label: "C"
points: 25
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-2-26092017-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 2_26092017.pdf (pp. 2-3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The paper prints neither an academic year nor a term; only the deadline (Rabu, 4 Oktober 2017) appears, so both fields are Unknown."
  - "The 4x4 matrix is drawn as bracket glyphs plus separate number spans in the text layer. Entries were rebuilt from span coordinates and confirmed against a 300 dpi render of the region."
  - "Part weights [10], [10], [5] sum to the 25 points recorded here."
---

## Problem

C. Essay

Hitunglah determinan dari

$$
A = \begin{bmatrix}
1 & -2 & 3 & 1 \\
5 & -9 & 6 & 3 \\
-1 & 2 & -6 & -2 \\
2 & 8 & 6 & 1
\end{bmatrix}
$$

dengan metode-metode berikut ini.

a. [10] Ekspansi baris atau kolom. Tuliskan juga baris atau kolom yang menjadi fokus Anda.

b. [10] Dengan OBE. Catatan : Tuliskan semua operasi yang Anda lakukan untuk mereduksi matriks.

c. [5] Dengan pendekatan kombinatorik. Catatan : Tuliskan semua hasil kali elementer bertanda yang Anda dapatkan dari matriks tersebut.

## Hint

All three methods must give the same number. Use them as cross-checks. For (a) expand along a row of your choice, for (b) reduce to upper triangular form with row additions only, and for (c) sum the $24$ signed elementary products $(-1)^{\sigma}a_{1\sigma(1)}a_{2\sigma(2)}a_{3\sigma(3)}a_{4\sigma(4)}$ over all column permutations $\sigma$.

## Solution

**a. Cofactor expansion along row 1.**

$$\det(A) = a_{11}C_{11} + a_{12}C_{12} + a_{13}C_{13} + a_{14}C_{14}, \qquad C_{1j} = (-1)^{1+j}M_{1j}.$$

The four minors of row 1 are

$$M_{11} = 18, \quad M_{12} = 30, \quad M_{13} = 81, \quad M_{14} = 282,$$

for example

$$M_{11} = \det\begin{bmatrix} -9 & 6 & 3 \\ 2 & -6 & -2 \\ 8 & 6 & 1 \end{bmatrix} = -9(-6 + 12) - 6(2 + 16) + 3(12 + 48) = -54 - 108 + 180 = 18.$$

With the alternating signs $C_{11} = 18$, $C_{12} = -30$, $C_{13} = 81$, $C_{14} = -282$:

$$\det(A) = 1(18) + (-2)(-30) + 3(81) + 1(-282) = 18 + 60 + 243 - 282 = 39.$$

**b. Row reduction (OBE).** Only row additions are used, and those do not change the determinant:

$$
\begin{aligned}
\begin{bmatrix} 1 & -2 & 3 & 1 \\ 5 & -9 & 6 & 3 \\ -1 & 2 & -6 & -2 \\ 2 & 8 & 6 & 1 \end{bmatrix}
&\xrightarrow{R_2 \leftarrow R_2 - 5R_1,\ R_3 \leftarrow R_3 + R_1,\ R_4 \leftarrow R_4 - 2R_1}
\begin{bmatrix} 1 & -2 & 3 & 1 \\ 0 & 1 & -9 & -2 \\ 0 & 0 & -3 & -1 \\ 0 & 12 & 0 & -1 \end{bmatrix} \\
&\xrightarrow{R_4 \leftarrow R_4 - 12R_2}
\begin{bmatrix} 1 & -2 & 3 & 1 \\ 0 & 1 & -9 & -2 \\ 0 & 0 & -3 & -1 \\ 0 & 0 & 108 & 23 \end{bmatrix} \\
&\xrightarrow{R_4 \leftarrow R_4 + 36R_3}
\begin{bmatrix} 1 & -2 & 3 & 1 \\ 0 & 1 & -9 & -2 \\ 0 & 0 & -3 & -1 \\ 0 & 0 & 0 & -13 \end{bmatrix}
\end{aligned}
$$

The last matrix is upper triangular, so its determinant is the product of the diagonal entries:

$$\det(A) = 1 \cdot 1 \cdot (-3) \cdot (-13) = 39.$$

**c. Combinatorial approach (Leibniz formula).** Each permutation $\sigma$ of the columns contributes the signed elementary product $(-1)^{\sigma}a_{1\sigma(1)}a_{2\sigma(2)}a_{3\sigma(3)}a_{4\sigma(4)}$, where the sign is $+$ for an even inversion count of $\sigma$ and $-$ for an odd one.

| $\sigma$ | Sign | Signed elementary product | Value |
| --- | --- | --- | --- |
| $(1,2,3,4)$ | $+$ | $+(1)(-9)(-6)(1)$ | $54$ |
| $(1,2,4,3)$ | $-$ | $-(1)(-9)(-2)(6)$ | $-108$ |
| $(1,3,2,4)$ | $-$ | $-(1)(6)(2)(1)$ | $-12$ |
| $(1,3,4,2)$ | $+$ | $+(1)(6)(-2)(8)$ | $-96$ |
| $(1,4,2,3)$ | $+$ | $+(1)(3)(2)(6)$ | $36$ |
| $(1,4,3,2)$ | $-$ | $-(1)(3)(-6)(8)$ | $144$ |
| $(2,1,3,4)$ | $-$ | $-(-2)(5)(-6)(1)$ | $-60$ |
| $(2,1,4,3)$ | $+$ | $+(-2)(5)(-2)(6)$ | $120$ |
| $(2,3,1,4)$ | $+$ | $+(-2)(6)(-1)(1)$ | $12$ |
| $(2,3,4,1)$ | $-$ | $-(-2)(6)(-2)(2)$ | $-48$ |
| $(2,4,1,3)$ | $-$ | $-(-2)(3)(-1)(6)$ | $-36$ |
| $(2,4,3,1)$ | $+$ | $+(-2)(3)(-6)(2)$ | $72$ |
| $(3,1,2,4)$ | $+$ | $+(3)(5)(2)(1)$ | $30$ |
| $(3,1,4,2)$ | $-$ | $-(3)(5)(-2)(8)$ | $240$ |
| $(3,2,1,4)$ | $-$ | $-(3)(-9)(-1)(1)$ | $-27$ |
| $(3,2,4,1)$ | $+$ | $+(3)(-9)(-2)(2)$ | $108$ |
| $(3,4,1,2)$ | $+$ | $+(3)(3)(-1)(8)$ | $-72$ |
| $(3,4,2,1)$ | $-$ | $-(3)(3)(2)(2)$ | $-36$ |
| $(4,1,2,3)$ | $-$ | $-(1)(5)(2)(6)$ | $-60$ |
| $(4,1,3,2)$ | $+$ | $+(1)(5)(-6)(8)$ | $-240$ |
| $(4,2,1,3)$ | $+$ | $+(1)(-9)(-1)(6)$ | $54$ |
| $(4,2,3,1)$ | $-$ | $-(1)(-9)(-6)(2)$ | $-108$ |
| $(4,3,1,2)$ | $-$ | $-(1)(6)(-1)(8)$ | $48$ |
| $(4,3,2,1)$ | $+$ | $+(1)(6)(2)(2)$ | $24$ |

Adding the 24 signed values gives $\det(A) = 39$, matching (a) and (b).