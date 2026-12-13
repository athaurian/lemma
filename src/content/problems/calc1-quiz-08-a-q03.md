---
id: calc1-quiz-08-a-q03
course: calc1
academic_year: 2025/2026
term: Odd
assessment_type: quiz
assessment_title: Kuis 8 Kalkulus 1 (Kode A, 21 Nov 2025)
paper_slug: calc1-quiz-08-a
question_number: 3
question_label: '3'
points: 40
language: id
topics:
- integral-applications
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- calc_01/quizzes/kuis_08_kode_a.pdf (pp. 4-5)
rubric_files:
- calc_01/quizzes/kuis_08_kode_a.pdf (pp. 5-6)
has_diagram: false
has_illegible: false
audit_notes:
- The source PDF is the combined solution and rubric document. The statement and the official rubric come from the same file.
- The dispatched rubric file solusi_rubrik_kuis_8_kode_a.pdf covers a different Quiz 8 paper (dated 27 Nov 2026), transcribed separately as q04-q06.
- Academic year and term inferred from the printed date 21 Nov 2025. The paper prints no academic year.
- The source solution on page 4 embeds a sketch image of the region that text extraction could not inspect, so no diagram is reproduced and has_diagram is false. The sketch requirement stays verbatim in the statement and its rubric points stay in Rubric Notes.
duplicate_of: calc1-quiz-08-b-q03
also_appeared_in:
- calc1-quiz-08-b-q03
---

## Problem

3. [40 poin] Tentukan volume benda putar yang terbentuk jika luasan tertutup yang dibatasi oleh dua kurva berikut memutari sumbu $y$:

- $y = x^2 + 1$
- $y = 3x + 1$

Buatlah sketsa terlebih dahulu yang menunjukkan kedua grafik fungsi di atas dan luasan yang dimaksud.

## Hint

Intersect the curves to find the $x$-limits, convert those points to $y$-limits, solve each curve for $x$ in terms of $y$, and compare the radii before applying the washer method $\pi\int (R_{\text{outer}}^2 - R_{\text{inner}}^2)\,dy$.

## Solution

Intersections:
$$x^2 + 1 = 3x + 1 \iff x^2 - 3x = 0 \iff x(x-3) = 0,$$
giving $x = 0$ and $x = 3$. The corresponding $y$-values are $y = 1$ and $y = 10$. The enclosed region spans $y \in [1,10]$.

For a horizontal slice at height $y$, solve each curve for $x$:
$$y = x^2+1 \implies x = \pm\sqrt{y-1}, \qquad y = 3x+1 \implies x = \frac{y-1}{3}.$$

At $y = 5$ the parabola branch is $\sqrt{5-1} = 2$ while the line is $\frac{5-1}{3} = \frac43$, which means the parabola is farther from the $y$-axis. The outer radius is $R_{\text{outer}}(y) = \sqrt{y-1}$ and the inner radius is $R_{\text{inner}}(y) = \frac{y-1}{3}$.

By the washer method,
$$V = \pi\int_1^{10}\left[\left(R_{\text{outer}}(y)\right)^2 - \left(R_{\text{inner}}(y)\right)^2\right]dy = \pi\int_1^{10}\left[(y-1) - \left(\frac{y-1}{3}\right)^2\right]dy.$$

Substitute $u = y-1$ with $du = dy$. The limits become $u = 0$ and $u = 9$:
$$V = \pi\int_0^9 \left(u - \frac{u^2}{9}\right)du = \pi\left[\frac{u^2}{2} - \frac{u^3}{27}\right]_0^9 = \pi\left(\frac{81}{2} - 27\right) = \boxed{\frac{27\pi}{2}}.$$

As a cross-check with cylindrical shells:
$$V = 2\pi\int_0^3 x\left((3x+1)-(x^2+1)\right)dx = 2\pi\int_0^3 (3x^2 - x^3)\,dx = 2\pi\left[x^3 - \frac{x^4}{4}\right]_0^3 = 2\pi\left(27 - \frac{81}{4}\right) = \frac{27\pi}{2}.$$

## Rubric Notes

Point weight printed in the source: 40 points, split by the rubric as 8 (intersections) + 7 (curves in $x$) + 10 (outer and inner function plus sketch) + 15 (volume).

Official solution (from the source PDF, math in KaTeX):
- Cari titik potong: $x^2 + 1 = 3x + 1$, $x^2 - 3x = 0$, $(x-3)x = 0$, dapat $x = 3$ dan $x = 0$.
- Karena memutari sumbu $y$ kita perlu nilai $y$ pada titik potong: $y = 3(3)+1 = 10$ dan $y = 3(0)+1 = 1$ sehingga interval nya $[1,10]$.
- Ubah dulu fungsi ke bentuk $x$ karena diputar di sumbu $y$: $y = x^2+1 \to x = \pm\sqrt{y-1}$ dan $y = 3x+1 \to x = \frac{y-1}{3}$.
- Cek fungsi luar (jari-jari lebih jauh dari sumbu $y$), kita coba sembarang nilai, misal $y=5$: $x = \pm\sqrt{5-1} = \pm 2$ dan $x = \frac{5-1}{3} = \frac43$. $x = \pm\sqrt{y-1}$ lebih jauh dari sumbu $y$, berarti $R_{\text{luar}}(y) = \sqrt{y-1}$ dan $R_{\text{dalam}}(y) = \frac{y-1}{3}$.
- Berdasarkan metode cincin, volume area yang diputar terhadap sumbu $y$ adalah $V = \pi\int_1^{10}\left(R_{\text{luar}}(y)\right)^2 - \left(R_{\text{dalam}}(y)\right)^2 dy = \pi\int_1^{10}(\sqrt{y-1})^2 - \left(\frac{y-1}{3}\right)^2 dy$.
- Substitusi $u = y-1$ dan $du = dy$: $= \pi\int_0^9 u - \frac{u^2}{9}\,du = \pi\left[\frac{u^2}{2} - \frac{u^3}{27}\right]_0^9 = \pi\left(\left(\frac{9^2}{2} - \frac{(3^2)^3}{3^3}\right) - (0-0)\right) = \pi\left(\frac{81}{2} - 3^3\right) = \pi\left(\frac{81-54}{2}\right) = \frac{27}{2}\pi$.

Rubrik (verbatim):
- Mencari titik potong:
  - Max 8 poin jika dengan tepat mencari 2 titik potong fungsi dengan tepat
  - 6 poin jika hanya salah satu titik potong tepat
  - 4 poin jika benar mencari kedua titik potong tapi tidak diubah ke bentuk y
- Mengubah fungsi ke bentuk x:
  - Max 7 poin jika dengan benar mengubah kedua fungsi ke bentuk x
  - 4 poin jika hanya salah satu fungsi diubah ke bentuk x dengan tepat
  - 1 poin jika tidak mengubah ke bentuk x
- Mensketsakan fungsi luar dan dalam:
  - Max 10 poin jika dengan tepat menentukan fungsi luar dalam dan mensketsakannya dengan baik
  - 7 poin jika tepat menentukan fungsi luar dalam tapi sketsa kurang tepat
  - 5 poin jika tepat menentukan fungsi luar dalam tapi tidak menggambar sketsa
  - 3 poin jika salah menentukan fungsi luar tapi sketsa sesuai
- Menghitung volume:
  - Max 15 poin jika rumus volume dengan metode cincin benar dan hasil volume benar
  - 10 poin jika pengintegralan sudah benar tapi salah ketika dimasukkan nilai interval
  - 7 poin jika salah karena salah dalam rumus pengintegralan
  - 5 poin jika memutar sumbu x tapi nilainya benar
