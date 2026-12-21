---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 55
question_label: "T2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q165.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology

T2. In each part, confirm that the vectors $u$ and $v$ satisfy the Cauchy–Schwarz inequality relative to the stated inner product.

(a) $M_{44}$ with the standard inner product.
$$u = \begin{bmatrix} 1 & 0 & 2 & 0 \\ 0 & -1 & 0 & 1 \\ 3 & 0 & 0 & 2 \\ 0 & 4 & -3 & 0 \end{bmatrix} \quad \text{and} \quad v = \begin{bmatrix} 2 & 2 & 1 & 3 \\ 3 & -1 & 0 & 1 \\ 1 & 0 & 0 & -2 \\ -3 & 1 & 2 & 0 \end{bmatrix}$$

(b) $R^4$ with the weighted Euclidean inner product with weights $w_1 = \frac{1}{2}$, $w_2 = \frac{1}{4}$, $w_3 = \frac{1}{8}$, $w_4 = \frac{1}{8}$.
$$u = (1, -2, 2, 1) \quad \text{and} \quad v = (0, -3, 3, -2)$$

## Hint

Compute $\langle u, v\rangle$, $\langle u, u\rangle$, and $\langle v, v\rangle$ for each inner product and check $\langle u, v\rangle^2 \le \langle u, u\rangle\langle v, v\rangle$.

## Solution

(a) For $M_{44}$ with the standard inner product, summing the products of corresponding entries gives
$$\langle u, v\rangle = 3, \qquad \langle u, u\rangle = 45, \qquad \langle v, v\rangle = 48.$$
Then $\langle u, v\rangle^2 = 9$ and $\langle u, u\rangle\langle v, v\rangle = 45\cdot 48 = 2160$, so
$$9 \le 2160,$$
and the Cauchy–Schwarz inequality holds.

(b) For the weighted inner product $\langle u, v\rangle = \sum w_iu_iv_i$,
$$\langle u, v\rangle = \frac{1}{2}(0) + \frac{1}{4}(-2)(-3) + \frac{1}{8}(2)(3) + \frac{1}{8}(1)(-2) = 2,$$
$$\langle u, u\rangle = \frac{1}{2} + \frac{1}{4}(4) + \frac{1}{8}(4) + \frac{1}{8} = \frac{17}{8}, \qquad \langle v, v\rangle = 0 + \frac{1}{4}(9) + \frac{1}{8}(9) + \frac{1}{8}(4) = \frac{31}{8}.$$
Then $\langle u, v\rangle^2 = 4$ and $\langle u, u\rangle\langle v, v\rangle = \frac{17}{8}\cdot\frac{31}{8} = \frac{527}{64}$, so
$$4 \le \frac{527}{64},$$
and the Cauchy–Schwarz inequality holds.
