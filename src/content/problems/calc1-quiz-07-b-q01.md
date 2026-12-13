---
id: "calc1-quiz-07-b-q01"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 7 Kalkulus 1 (Kode B, 14 Nov 2025)"
paper_slug: "calc1-quiz-07-b"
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
  - "calc_01/quizzes/kuis_07_kode_b.pdf (p. 1)"
rubric_files:
  - "calc_01/quizzes/kuis_07_kode_b.pdf (pp. 1-3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source PDF is the combined solution and rubric document (titled Solusi Kuis 7 Kalkulus 1, dated 14 Nov 2025), so the statement and the official rubric come from the same file."
  - "The dispatched rubric file solusi_rubrik_kuis_7_kode_b.pdf covers a different Quiz 7 paper (dated 20 Nov 2026, different problems) and was not used."
  - "Academic year and term inferred from the printed date 14 Nov 2025. The paper prints no academic year."
---

## Problem

1. [35 poin] Hitunglah integral berikut menggunakan definisi integral tentu dan mengambil titik sampel ujung kanan pada setiap partisi (Riemann kanan).

$$\int_{-1}^{3} (2 - x^2)\,dx$$

## Hint

Write the right Riemann sum for a uniform partition, with $\Delta x = \frac{4}{n}$ and $x_i = -1 + \frac{4i}{n}$, then use the sum formulas for $\sum i$ and $\sum i^2$ before taking $n \to \infty$.

## Solution

Partition $[-1,3]$ into $n$ equal subintervals. Each has length

$$\Delta x = \frac{3-(-1)}{n} = \frac{4}{n}, \qquad x_i = -1 + i\,\Delta x = -1 + \frac{4i}{n}.$$

Evaluate $f(x) = 2 - x^2$ at the right endpoints:

$$f(x_i) = 2 - \left(-1 + \frac{4i}{n}\right)^2 = 2 - \left(1 - \frac{8i}{n} + \frac{16i^2}{n^2}\right) = 1 + \frac{8i}{n} - \frac{16i^2}{n^2}.$$

The right Riemann sum is

$$\sum_{i=1}^{n} f(x_i)\,\Delta x = \sum_{i=1}^{n}\left(1+\frac{8i}{n}-\frac{16i^2}{n^2}\right)\frac{4}{n} = \frac{4}{n}\sum_{i=1}^{n} 1 + \frac{32}{n^2}\sum_{i=1}^{n} i - \frac{64}{n^3}\sum_{i=1}^{n} i^2.$$

Using $\sum_{i=1}^n 1 = n$, $\sum_{i=1}^n i = \frac{n(n+1)}{2}$ and $\sum_{i=1}^n i^2 = \frac{n(n+1)(2n+1)}{6}$,

$$\sum_{i=1}^{n} f(x_i)\,\Delta x = 4 + 16\left(1+\frac{1}{n}\right) - \frac{32}{3}\left(2+\frac{3}{n}+\frac{1}{n^2}\right).$$

Taking $n \to \infty$,

$$\int_{-1}^{3} (2-x^2)\,dx = \lim_{n\to\infty}\left[4 + 16\left(1+\frac{1}{n}\right) - \frac{32}{3}\left(2+\frac{3}{n}+\frac{1}{n^2}\right)\right] = 4 + 16 - \frac{64}{3} = \boxed{-\frac{4}{3}}.$$

Check with the Fundamental Theorem of Calculus:

$$\left[2x - \frac{x^3}{3}\right]_{-1}^{3} = (6-9) - \left(-2+\frac{1}{3}\right) = -3 + \frac{5}{3} = -\frac{4}{3}.$$

## Rubric Notes

Official solution (from the source document, math in KaTeX):

- Untuk interval $[-1,3]$ jika kita bagi jadi $n$ subinterval yang sama panjang maka tiap subinterval panjangnya $\Delta x = \dfrac{3-(-1)}{n} = \dfrac{4}{n}$.
- $x_i = -1 + i(\Delta x) = -1 + i\left(\dfrac{4}{n}\right)$.
- $f(x_i) = 2 - x_i^2 = 2 - \left(-1 + i\left(\dfrac{4}{n}\right)\right)^2 = 2 - \left(1 - \dfrac{8i}{n} + \dfrac{16i^2}{n^2}\right) = 1 + \dfrac{8i}{n} - \dfrac{16i^2}{n^2}$.

Jika kita gunakan $x_i$ sebagai titik sampel $x_i$, berdasarkan Jumlahan Riemann:

$$\sum_{i=1}^{n} f(x_i)\Delta x_i = \sum_{i=1}^{n} f(x_i)\Delta x = \sum_{i=1}^{n}\left(1+\frac{8i}{n}-\frac{16i^2}{n^2}\right)\frac{4}{n} = \sum_{i=1}^{n}\left(\frac{4}{n}+\frac{32i}{n^2}-\frac{64i^2}{n^3}\right)$$

$$= \frac{4}{n}\sum_{i=1}^{n} 1 + \frac{32}{n^2}\sum_{i=1}^{n} i - \frac{64}{n^3}\sum_{i=1}^{n} i^2 = \frac{4}{n}(n) + \frac{32}{n^2}\left(\frac{n(n+1)}{2}\right) - \frac{64}{n^3}\left(\frac{n(n+1)(2n+1)}{6}\right)$$

$$= \frac{4}{n}(n) + \frac{32}{n^2}\left(\frac{n^2+n}{2}\right) - \frac{64}{n^3}\left(\frac{2n^3+3n^2+n}{6}\right) = 4 + 16\left(1+\frac{1}{n}\right) - \frac{32}{3}\left(2+\frac{3}{n}+\frac{1}{n^2}\right)$$

Ketika panjang subinterval mendekati 0 maka $n$ mendekati $\infty$, sehingga:

$$\int_{-1}^{3}(2-x^2)\,dx = \lim_{n\to\infty}\sum_{i=1}^{n} f(x_i)\Delta x_i = \lim_{n\to\infty}\left[4+16\left(1+\frac{1}{n}\right)-\frac{32}{3}\left(2+\frac{3}{n}+\frac{1}{n^2}\right)\right] = 4+16-\frac{64}{3} = -\frac{4}{3}$$

Grading breakdown (verbatim, Indonesian):

- **Menentukan rumus $x_i$ dan $f(x_i)$**
  - Max 12 poin jika rumus $x_i$ yang ditentukan benar dan ketika dimasukkan ke $f(x_i)$ juga benar
  - 9 poin jika rumus $x_i$ yang ditentukan benar tapi ketika dimasukkan ke $f(x_i)$ salah hitung
  - 7 poin jika rumus $x_i$ salah karena salah hitung
  - 5 poin jika rumus $x_i$ salah karena salah hitung rumus panjang interval
- **Menghitung notasi sigma**
  - Max 13 poin jika hitungan notasi sigma benar yakni hasilnya $= 4+16\left(1+\frac{1}{n}\right)-\frac{32}{3}\left(2+\frac{3}{n}+\frac{1}{n^2}\right)$
  - 10 poin jika salah hitung minor tapi rumus untuk tiap notasi sigma sudah benar
  - 7 poin jika salah menggunakan rumus notasi sigma sehingga hasil salah
  - 7 poin jika rumus $f(x_i)$ atau $\Delta x_i$ sudah salah tapi hitungan notasi sigma bersesuaian
  - 4 poin jika rumus $f(x_i)$ atau $\Delta x_i$ sudah salah tapi juga salah hitung saat notasi sigma
- **Limit n menuju tak hingga dan hasil akhir**
  - Max 10 poin jika hitungan limit menuju tak hingga benar dan hasil akhir benar
  - 8 poin jika hitungan salah minor menghitung limit menuju tak hingga sehingga hasil akhir salah
  - 5 poin jika salah dalam melakukan limit menuju tak hingga (misal tidak membuat 0 yang pangkat n penyebut lebih tinggi)
  - 5 poin jika hasil notasi sigma sudah salah tapi ketika dihitung limit menuju tak hingga nya sesuai
  - 3 poin jika hasil notasi sigma sudah salah tapi ketika dihitung limit menuju tak hingga nya juga salah hitung

The official final answer was re-checked with SymPy: $\int_{-1}^{3}(2-x^2)\,dx = -\frac{4}{3}$.
