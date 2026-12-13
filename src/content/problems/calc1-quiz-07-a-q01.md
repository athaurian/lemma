---
id: "calc1-quiz-07-a-q01"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 7 Kalkulus 1 (Kode A, 14 Nov 2025)"
paper_slug: "calc1-quiz-07-a"
question_number: 1
question_label: "1"
points: 35
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/kuis_07_kode_a.pdf (p. 1)"
rubric_files:
  - "calc_01/quizzes/kuis_07_kode_a.pdf (pp. 2-3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source PDF is the combined solution and rubric document, so the statement and the official rubric come from the same file."
  - "The dispatched rubric file solusi_rubrik_kuis_7_kode_a.pdf covers a different Quiz 7 paper (dated 20 Nov 2026, different problems) and was not used."
  - "Academic year and term inferred from the printed date 14 Nov 2025. The paper prints no academic year."
---

## Problem

1. [35 poin] Hitunglah integral berikut menggunakan definisi integral tentu dan mengambil titik sampel ujung kanan pada partisi yang seragam (Riemann kanan).

$$\int_{-2}^{1} (x^2 - 3)\,dx$$

## Hint

Partition $[-2,1]$ into $n$ equal subintervals and use right endpoints, so $\Delta x = \frac{3}{n}$ and $x_i = -2 + \frac{3i}{n}$. Expand $f(x_i)$, sum with $\sum_{i=1}^n i = \frac{n(n+1)}{2}$ and $\sum_{i=1}^n i^2 = \frac{n(n+1)(2n+1)}{6}$, then let $n \to \infty$.

## Solution

Partition $[-2,1]$ into $n$ equal subintervals. Each has length

$$\Delta x = \frac{1-(-2)}{n} = \frac{3}{n}, \qquad x_i = -2 + i\,\Delta x = -2 + \frac{3i}{n}.$$

At the right endpoint $x_i$,

$$f(x_i) = x_i^2 - 3 = \left(-2+\frac{3i}{n}\right)^2 - 3 = 4 - \frac{12i}{n} + \frac{9i^2}{n^2} - 3 = 1 - \frac{12i}{n} + \frac{9i^2}{n^2}.$$

The right Riemann sum is

$$\sum_{i=1}^n f(x_i)\,\Delta x = \sum_{i=1}^n \left(1 - \frac{12i}{n} + \frac{9i^2}{n^2}\right)\frac{3}{n} = \sum_{i=1}^n \left(\frac{3}{n} - \frac{36i}{n^2} + \frac{27i^2}{n^3}\right).$$

Using $\sum_{i=1}^n 1 = n$, $\sum_{i=1}^n i = \frac{n(n+1)}{2}$ and $\sum_{i=1}^n i^2 = \frac{n(n+1)(2n+1)}{6}$,

$$\sum_{i=1}^n f(x_i)\,\Delta x = \frac{3}{n}(n) - \frac{36}{n^2}\cdot\frac{n(n+1)}{2} + \frac{27}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} = 3 - 18\left(1+\frac1n\right) + \frac92\left(2 + \frac3n + \frac{1}{n^2}\right).$$

Taking the limit as $n \to \infty$,

$$\int_{-2}^{1} (x^2-3)\,dx = \lim_{n\to\infty}\sum_{i=1}^n f(x_i)\,\Delta x = 3 - 18 + 9 = \boxed{-6}.$$

Check with the antiderivative: $\left[\frac{x^3}{3} - 3x\right]_{-2}^{1} = \left(\frac13 - 3\right) - \left(-\frac83 + 6\right) = -6$.

## Rubric Notes

Point weight printed in the source: 35 points, split by the rubric as 12 (formula for $x_i$ and $f(x_i)$) + 13 (sigma notation) + 10 (limit and final result).

Official solution (from the source PDF, math in KaTeX):
- Untuk interval $[-2,1]$ jika kita bagi jadi $n$ subinterval yang sama panjang maka tiap subinterval panjangnya $\Delta x = \frac{1-(-2)}{n} = \frac{3}{n}$
- $x_i = -2 + i(\Delta x) = -2 + i\left(\frac3n\right)$
- $f(x_i) = x_i^2 - 3 = \left(-2 + i\left(\frac3n\right)\right)^2 - 3 = \left(4 - \frac{12i}{n} + \frac{9i^2}{n^2}\right) - 3 = 1 - \frac{12i}{n} + \frac{9i^2}{n^2}$
- Jika kita gunakan $x_i$ sebagai titik sampel $x_i$, berdasarkan Jumlahan Riemann $\sum_{i=1}^n f(x_i)\Delta x_i = \sum_{i=1}^n f(x_i)\Delta x$
- $= \sum_{i=1}^n \left(1 - \frac{12i}{n} + \frac{9i^2}{n^2}\right)\frac3n = \sum_{i=1}^n \left(\frac3n - \frac{36i}{n^2} + \frac{27i^2}{n^3}\right)$
- $= \frac3n\sum_{i=1}^n 1 - \frac{36}{n^2}\sum_{i=1}^n i + \frac{27}{n^3}\sum_{i=1}^n i^2$
- $= \frac3n(n) - \frac{36}{n^2}\left(\frac{n(n+1)}{2}\right) + \frac{27}{n^3}\left(\frac{n(n+1)(2n+1)}{6}\right)$
- $= \frac3n(n) - \frac{36}{n^2}\left(\frac{n^2+n}{2}\right) + \frac{27}{n^3}\left(\frac{2n^3+3n^2+n}{6}\right)$
- $= 3 - 18\left(1+\frac1n\right) + \frac92\left(2+\frac3n+\frac{1}{n^2}\right)$
- Ketika panjang subinterval mendekati 0 maka $n$ mendekati $\infty$, sehingga $\int_{-2}^{1} (x^2-3)\,dx = \lim_{n\to\infty}\sum_{i=1}^n f(x_i)\Delta x_i = \lim_{n\to\infty}\left(3 - 18\left(1+\frac1n\right) + \frac92\left(2+\frac3n+\frac{1}{n^2}\right)\right) = 3 - 18 + 9 = -6$

Rubrik (verbatim):
- Menentukan rumus $x_i$ dan $f(x_i)$:
  - Max 12 poin jika rumus $x_i$ yang ditentukan benar dan ketika dimasukkan ke $f(x_i)$ juga benar
  - 9 poin jika rumus $x_i$ yang ditentukan benar tapi ketika dimasukkan ke $f(x_i)$ salah hitung
  - 7 poin jika rumus $x_i$ salah karena salah hitung
  - 5 poin jika rumus $x_i$ salah karena salah hitung rumus panjang interval
- Menghitung notasi sigma:
  - Max 13 poin jika hitungan notasi sigma benar yakni hasilnya $= 3 - 18\left(1+\frac1n\right) + \frac92\left(2+\frac3n+\frac{1}{n^2}\right)$
  - 10 poin jika salah hitung minor tapi rumus untuk tiap notasi sigma sudah benar
  - 7 poin jika salah menggunakan rumus notasi sigma sehingga hasil salah
  - 7 poin jika rumus $f(x_i)$ atau $\Delta x_i$ sudah salah tapi hitungan notasi sigma bersesuaian
  - 4 poin jika rumus $f(x_i)$ atau $\Delta x_i$ sudah salah tapi juga salah hitung saat notasi sigma
- Limit n menuju tak hingga & hasil akhir:
  - Max 10 poin jika hitungan limit menuju tak hingga benar dan hasil akhir benar
  - 8 poin jika hitungan salah minor menghitung limit menuju tak hingga sehingga hasil akhir salah
  - 5 poin jika salah dalam melakukan limit menuju tak hingga (misal tidak membuat 0 yang pangkat n penyebut lebih tinggi)
  - 5 poin jika hasil notasi sigma sudah salah tapi ketika dihitung limit menuju tak hingga nya sesuai
  - 3 poin jika hasil notasi sigma sudah salah tapi ketika dihitung limit menuju tak hingga nya juga salah hitung
