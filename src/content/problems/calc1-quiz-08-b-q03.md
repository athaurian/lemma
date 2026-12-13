---
id: calc1-quiz-08-b-q03
course: calc1
academic_year: 2025/2026
term: Odd
assessment_type: quiz
assessment_title: Kuis 8 Kalkulus 1 (Kode B, 21 Nov 2025)
paper_slug: calc1-quiz-08-b
question_number: 3
question_label: '3'
points: 40
language: id
topics:
- integral-applications
difficulty: 2
question_format: open
verification: rubric-verified
rubric_typo_suspected: true
source_files:
- calc_01/quizzes/kuis_08_kode_b.pdf (pp. 4-5)
rubric_files:
- calc_01/quizzes/kuis_08_kode_b.pdf (p. 5)
has_diagram: false
has_illegible: false
audit_notes:
- The source PDF is the combined solution and rubric document, so the statement and the official rubric come from the same file.
- The dispatched rubric file solusi_rubrik_kuis_8_kode_b.pdf covers a different Quiz 8 paper (dated 27 Nov 2026, different problems) and was not used.
- Academic year and term inferred from the printed date 21 Nov 2025. The paper prints no academic year.
- The problem asks for a sketch and the source solution embeds one as a raster image on p. 4. The sketch is not reproduced here because it cannot be visually verified in this run. The sketch requirement stays verbatim in the statement and its rubric points stay in Rubric Notes.
duplicate_of: null
also_appeared_in:
- calc1-quiz-08-a-q03
---

## Problem

3. [40 poin] Tentukan volume benda putar yang terbentuk jika luasan tertutup yang dibatasi oleh dua kurva berikut memutari sumbu $y$:

- $y = x^2 + 2$
- $y = 4x + 2$

Buatlah sketsa terlebih dahulu yang menunjukkan kedua grafik fungsi di atas dan luasan yang dimaksud.

## Hint

Intersect the curves to find the $x$-limits, convert those points to $y$-limits, solve each curve for $x$ in terms of $y$, and compare the radii before applying the washer method $\pi\int (R_{\text{outer}}^2 - R_{\text{inner}}^2)\,dy$.

## Solution

Intersections:
$$x^2 + 2 = 4x + 2 \iff x^2 - 4x = 0 \iff x(x-4) = 0,$$
giving $x = 0$ and $x = 4$. The corresponding $y$-values are $y = 2$ and $y = 18$, so the enclosed region spans $y \in [2,18]$.

For a horizontal slice at height $y$, solve each curve for $x$:
$$y = x^2+2 \implies x = \pm\sqrt{y-2}, \qquad y = 4x+2 \implies x = \frac{y-2}{4}.$$

At $y = 11$ the parabola branch is $\sqrt{11-2} = 3$ while the line is $\frac{11-2}{4} = \frac94$, which means the parabola is farther from the $y$-axis. The outer radius is $R_{\text{outer}}(y) = \sqrt{y-2}$ and the inner radius is $R_{\text{inner}}(y) = \frac{y-2}{4}$.

By the washer method,
$$V = \pi\int_2^{18}\left[\left(R_{\text{outer}}(y)\right)^2 - \left(R_{\text{inner}}(y)\right)^2\right]dy = \pi\int_2^{18}\left[(y-2) - \left(\frac{y-2}{4}\right)^2\right]dy.$$

Substitute $u = y-2$ with $du = dy$. The limits become $u = 0$ and $u = 16$:
$$V = \pi\int_0^{16} \left(u - \frac{u^2}{16}\right)du = \pi\left[\frac{u^2}{2} - \frac{u^3}{48}\right]_0^{16} = \pi\left(128 - \frac{256}{3}\right) = \boxed{\frac{128\pi}{3}}.$$

As a cross-check with cylindrical shells:
$$V = 2\pi\int_0^4 x\left((4x+2)-(x^2+2)\right)dx = 2\pi\int_0^4 (4x^2 - x^3)\,dx = 2\pi\left[\frac{4x^3}{3} - \frac{x^4}{4}\right]_0^4 = 2\pi\left(\frac{256}{3} - 64\right) = \frac{128\pi}{3}.$$

## Rubric Notes

Point weight printed in the source: 40 points, split by the rubric as 8 (intersections) + 7 (curves in $x$) + 10 (outer and inner function plus sketch) + 15 (volume).

Official solution (from the source PDF, math in KaTeX):
- Cari titik potong untuk liat batas integral: $x^2 + 2 = 4x + 2$, $x^2 - 4x = 0$, $(x-4)x = 0$. Dapat $x = 4$ dan $x = 0$.
- Karena memutari sumbu y kita perlu nilai y pada titik potong: $y = 4(4)+2 = 18$ dan $y = 4(0)+2 = 2$ sehingga interval nya $[2,18]$.
- Ubah dulu fungsi ke bentuk x karena diputar di sumbu y: $y = x^2+2 \to x = \pm\sqrt{y-2}$ dan $y = 4x+2 \to x = \frac{y-2}{4}$.
- Cek fungsi luar dalam (jari-jari lebih jauh dekat dari sumbu y), kita coba sembarang nilai, misal $y=11$: $x = \pm\sqrt{11-2} = \pm 3$ dan $x = \frac{11-2}{4} = \frac94$. $x = \pm\sqrt{y-2}$ lebih jauh dari sumbu y, berarti $R_{\text{luar}}(y) = \sqrt{y-2}$ dan $R_{\text{dalam}}(y) = \frac{y-2}{4}$.
- Berdasarkan metode cincin, volume area yang diputar terhadap sumbu y adalah $V = \pi\int_2^{18} (R_{\text{luar}}(y))^2 - (R_{\text{dalam}}(y))^2\,dy = \pi\int_2^{18} (\sqrt{y-2})^2 - \left(\frac{y-2}{4}\right)^2 dy$.
- Substitusi $u = y-2$ dan $du = dy$: $= \pi\int_0^{16} u - \frac{u^2}{16}\,du = \pi\left[\frac{u^2}{2} - \frac{u^3}{16 \times 3}\right]_0^{16} = \pi\left(\left(\frac{16^2}{2} - \frac{16^3}{16 \times 3}\right) - (0 - 0)\right) = \pi\left(\frac{256}{2} - \frac{256}{3}\right) = \pi\left(\frac{668-512}{6}\right) = \pi\left(\frac{256}{6}\right) = \frac{128}{3}\pi$.

[Verification Note: SymPy confirms both the washer integral and the shell cross-check evaluate to $V = \frac{128\pi}{3}$. The printed numerator $668-512$ is a typo for $768-512 = 256$, which is consistent with the next line $\pi \cdot \frac{256}{6} = \frac{128\pi}{3}$.]

Rubrik (verbatim):
- Mencari titik potong:
  - Max 8 poin jika dengan tepat mencari 2 titik potong fungsi dengan tepat
  - 6 poin jika hanya salah satu titik potong tepat
  - 4 poin jika benar mencari kedua titik potong tapi tidak diubah ke bentuk y
- Mengubah fungsi ke bentuk x:
  - Max 7 poin jika dengan benar mengubah kedua fungsi ke bentuk x
  - 4 poin jika hanya salah satu fungsi diubah ke bentuk x dengan tepat
  - 1 poin jika tidak mengubah ke bentuk x
- Fungsi luar dalam dan sketsa:
  - Max 10 poin jika dengan tepat menentukan fungsi luar dalam dan mensketsakannya dengan baik
  - 7 poin jika tepat menentukan fungsi luar dalam tapi sketsa kurang tepat
  - 5 poin jika tepat menentukan fungsi luar dalam tapi tidak menggambar sketsa
  - 3 poin jika salah menentukan fungsi luar tapi sketsa sesuai
- Menghitung volume:
  - Max 15 poin jika rumus volume dengan metode cincin benar dan hasil volume benar
  - 10 poin jika pengintegralan sudah benar tapi salah ketika dimasukkan nilai interval
  - 7 poin jika salah karena salah dalam rumus pengintegralan
  - 5 poin jika memutar sumbu x tapi nilainya benar
