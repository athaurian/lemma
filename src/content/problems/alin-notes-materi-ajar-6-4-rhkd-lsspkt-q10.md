---
id: "alin-notes-materi-ajar-6-4-rhkd-lsspkt-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.4 RHKD LSSPKT"
paper_slug: "alin-notes-materi-ajar-6-4-rhkd-lsspkt"
question_number: 10
question_label: "Aplikasi: registrasi gambar"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-4-rhkd-lsspkt-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_4 RHKD LSSPKT.pdf (pp. 36-37)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide writes the control points as (x, y) to (u, v), but its printed equations substitute (u, v) = (10, 15) and (x, y) = (3, 5), so the model expresses (x, y) in terms of (u, v). The solution follows the printed equations and inverts the fitted map to answer the image 1 to image 2 question."
  - "Fitting the map in the direction of the printed arrow instead gives (9.19, 10.14) for Monas, so its location is stable at about (9.2, 10)."
---

## Problem

Diketahui fungsi yang memetakan kedua gambar yang dimaksud, $(u, v)$ ke $(x, y)$ dengan aturan sebagai berikut:

$$x = au + bv + c, \qquad y = bu + av + d.$$

Untuk menghitung koefisien $(a, b, c, d)$ dipergunakan 5 titik kontrol:

| $(x, y)$ | $(u, v)$ |
| --- | --- |
| $(3, 5)$ | $(10, 15)$ |
| $(7, 10)$ | $(15, 18)$ |
| $(0, 5)$ | $(5, 10)$ |
| $(4, 1)$ | $(8, 5)$ |
| $(2, 3)$ | $(10, 8)$ |

Dari setiap pasang titik ini dapat diturunkan dua persamaan berdasarkan aturan fungsi di atas, misalnya untuk $(3, 5) \mapsto (10, 15)$, diperoleh persamaan

$$10a + 15b + c = 3, \qquad 15a + 10b + d = 5.$$

Tentukan aturan yang memetakan titik pada gambar pertama pada koordinat gambar kedua. Tugu Monas terletak di titik $(3, 4)$ di gambar pertama. Di manakah koordinat Tugu Monas di gambar kedua?

## Hint

The printed example fixes the convention: each pair $(x, y) \mapsto (u, v)$ gives the two rows $[u, v, 1, 0]$ and $[v, u, 0, 1]$ with right-hand sides $x$ and $y$. Solve the normal system for $(a, b, c, d)$, then invert the fitted map, since the question asks for image 1 to image 2.

## Solution

The slide labels each control point as $(x, y) \mapsto (u, v)$, but its printed equations use the right-hand point as the input and the left-hand point as the output. So the model expresses the output pair in terms of the input pair, and each control point contributes

$$au + bv + c = x, \qquad bu + av + d = y.$$

Stacking these ten equations in the order $(a, b, c, d)$ gives $Mq = y$ with

$$M = \begin{bmatrix} 10 & 15 & 1 & 0 \\ 15 & 10 & 0 & 1 \\ 15 & 18 & 1 & 0 \\ 18 & 15 & 0 & 1 \\ 5 & 10 & 1 & 0 \\ 10 & 5 & 0 & 1 \\ 8 & 5 & 1 & 0 \\ 5 & 8 & 0 & 1 \\ 10 & 8 & 1 & 0 \\ 8 & 10 & 0 & 1 \end{bmatrix}, \qquad q = \begin{bmatrix} a \\ b \\ c \\ d \end{bmatrix}, \qquad y = \begin{bmatrix} 3 \\ 5 \\ 7 \\ 10 \\ 0 \\ 5 \\ 4 \\ 1 \\ 2 \\ 3 \end{bmatrix}.$$

The normal system is $M^T M q = M^T y$ with

$$M^T M = \begin{bmatrix} 1252 & 1180 & 48 & 56 \\ 1180 & 1252 & 56 & 48 \\ 48 & 56 & 5 & 0 \\ 56 & 48 & 0 & 5 \end{bmatrix}, \qquad M^T y = \begin{bmatrix} 521 \\ 470 \\ 16 \\ 24 \end{bmatrix}.$$

Solving gives

$$
\begin{aligned}
a &= \frac{20501}{33152} \approx 0.61839, \\
b &= -\frac{891}{33152} \approx -0.026876, \\
c &= -\frac{10093}{4144} \approx -2.43557, \\
d &= -\frac{7741}{4144} \approx -1.86800.
\end{aligned}
$$

So the fitted rule is

$$x = 0.61839u - 0.026876v - 2.43557, \qquad y = -0.026876u + 0.61839v - 1.86800.$$

This rule maps image 2 coordinates to image 1 coordinates. To locate Monas in image 2, invert it. From $x - c = au + bv$ and $y - d = bu + av$,

$$\begin{bmatrix} u \\ v \end{bmatrix} = \frac{1}{a^2 - b^2} \begin{bmatrix} a & -b \\ -b & a \end{bmatrix} \begin{bmatrix} x - c \\ y - d \end{bmatrix}.$$

With $a^2 - b^2 \approx 0.38169$ and Monas $(x, y) = (3, 4)$:

$$u \approx \frac{0.61839(5.43557) + 0.026876(5.86800)}{0.38169} \approx 9.2196,$$

$$v \approx \frac{0.026876(5.43557) + 0.61839(5.86800)}{0.38169} \approx 9.8898.$$

$$\boxed{(u, v) \approx (9.22, 9.89)}$$

So Tugu Monas lies at about $(9.2, 9.9)$ in the second image.
