---
id: "alin-slides-24-lk-lss-aplikasi-mei-2023-q01"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "slides"
assessment_title: "Lembar Kerja - Aplikasi Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012, Genap 2022/2023)"
paper_slug: "alin-slides-24-lk-lss-aplikasi-mei-2023"
question_number: 1
question_label: "Aplikasi: registrasi gambar"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-24-lk-lss-aplikasi-mei-2023-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/24_LK_LSS Aplikasi-Mei 2023.pdf (pp. 1-2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The worksheet prints the control points as (x, y) to (u, v) but its Petunjuk substitutes (u, v) = (10, 15) and (x, y) = (3, 5), so the fitted model expresses (x, y) in terms of (u, v). The solution follows the printed equations and inverts the map for the Monas question."
  - "Reading (u, v) as image 1 instead, following the function statement literally, gives Monas at about (-0.69, 0.52) in image 2."
---

## Problem

Komputasi berikut ini digunakan untuk melakukan registrasi 2 gambar. Gambar Jakarta direkam dengan menggunakan sensor optik yang diletakkan di satelit. Gambar yang kedua hasil rekaman radar yang diletakkan di pesawat terbang. Kedua gambar akan mempunyai orientasi berbeda, skala berbeda dan warna berbeda, tetapi sebenarnya obyek-obyek yg ada pada kedua gambar sama karena daerah yang dipotret sama yaitu Jakarta.

Kita ingin menggunakan informasi kedua gambar untuk mengidentifikasi obyek-obyek tersebut. Langkah pertama kedua gambar harus bisa dihimpitkan persis sama. Caranya kita siapkan pasangan titik kontrol dari kedua gambar (titik control yang dipakai biasanya percabangan jalan, Monas, Semanggi, Danau Sunter dll. Untuk lebih mudahnya, gambar yang pertama akan dipetakan pada sistem koordinat gambar kedua. Dalam bentuk yang sudah dimodelkan secara matematis dari masalah nyata. Diketahui fungsi yang memetakan kedua gambar yang dimaksud, $(u, v)$ ke $(x, y)$ dengan aturan sebagai berikut

$$x = au + bv + c, \qquad y = bu + av + d$$

untuk menghitung koefisien $(a, b, c, d)$ dipergunakan 5 titik kontrol

$$
\begin{aligned}
(x, y) &\mapsto (u, v) \\
(3, 5) &\mapsto (10, 15) \\
(7, 10) &\mapsto (15, 18) \\
(0, 5) &\mapsto (5, 10) \\
(4, 1) &\mapsto (8, 5) \\
(2, 3) &\mapsto (10, 8)
\end{aligned}
$$

Tentukan aturan yang memetakan titik pada gambar pertama pada koordinat gambar kedua. Tugu Monas terletak di titik $(3, 4)$ di gambar pertama. Di manakah koordinat Tugu Monas di gambar kedua?

**Petunjuk:** Dari setiap pasang titik ini dapat diturunkan dua persamaan berdasarkan aturan fungsi di atas, misalnya untuk $(3, 5) \mapsto (10, 15)$, diperoleh persamaan:

$$10a + 15b + c = 3, \qquad 15a + 10b + d = 5$$

Pergunakan bantuan perangkat lunak untuk menyelesaikan persamaan normal yang diperoleh.

## Hint

Each control point gives two linear equations in the four unknowns $a, b, c, d$: one from the $x$-rule and one from the $y$-rule. Collect the ten equations, solve the normal equations for the least squares fit, and then invert the fitted map to answer the Monas question.

## Solution

Follow the printed example: the pair $(x, y) \mapsto (u, v)$ contributes
$$au + bv + c = x, \qquad bu + av + d = y.$$
Stacking the ten equations in the unknown order $(a, b, c, d)$ gives $Mq = y$ with
$$
M = \begin{bmatrix} 10 & 15 & 1 & 0 \\ 15 & 10 & 0 & 1 \\ 15 & 18 & 1 & 0 \\ 18 & 15 & 0 & 1 \\ 5 & 10 & 1 & 0 \\ 10 & 5 & 0 & 1 \\ 8 & 5 & 1 & 0 \\ 5 & 8 & 0 & 1 \\ 10 & 8 & 1 & 0 \\ 8 & 10 & 0 & 1 \end{bmatrix}, \qquad q = \begin{bmatrix} a \\ b \\ c \\ d \end{bmatrix}, \qquad y = \begin{bmatrix} 3 \\ 5 \\ 7 \\ 10 \\ 0 \\ 5 \\ 4 \\ 1 \\ 2 \\ 3 \end{bmatrix}.
$$

No exact rule fits all five control points, so solve the normal equations $M^T M q = M^T y$:
$$
M^T M = \begin{bmatrix} 1252 & 1180 & 48 & 56 \\ 1180 & 1252 & 56 & 48 \\ 48 & 56 & 5 & 0 \\ 56 & 48 & 0 & 5 \end{bmatrix}, \qquad M^T y = \begin{bmatrix} 521 \\ 470 \\ 16 \\ 24 \end{bmatrix}.
$$

Solving (with software, as instructed) gives
$$
\begin{aligned}
a &= \frac{20501}{33152} \approx 0.61839, \\
b &= -\frac{891}{33152} \approx -0.026876, \\
c &= -\frac{10093}{4144} \approx -2.43557, \\
d &= -\frac{7741}{4144} \approx -1.86800.
\end{aligned}
$$

The fitted rule is
$$x = 0.61839u - 0.026876v - 2.43557, \qquad y = -0.026876u + 0.61839v - 1.86800.$$

This rule computes $(x, y)$ from $(u, v)$, and the table lists $(x, y)$ first: it maps image 2 coordinates to image 1 coordinates. Monas is given in image 1 at $(x, y) = (3, 4)$, so invert the rule. From $x - c = au + bv$ and $y - d = bu + av$,
$$\begin{bmatrix} u \\ v \end{bmatrix} = \frac{1}{a^2 - b^2} \begin{bmatrix} a & -b \\ -b & a \end{bmatrix} \begin{bmatrix} x - c \\ y - d \end{bmatrix}, \qquad a^2 - b^2 \approx 0.38169.$$

With $x - c \approx 5.43557$ and $y - d \approx 5.86800$,
$$u \approx \frac{0.61839(5.43557) + 0.026876(5.86800)}{0.38169} \approx 9.2196, \qquad v \approx \frac{0.026876(5.43557) + 0.61839(5.86800)}{0.38169} \approx 9.8898.$$

$$\boxed{(u, v) \approx (9.22, 9.89)}$$

Tugu Monas lies at about $(9.2, 9.9)$ in the coordinate system of the second image.
