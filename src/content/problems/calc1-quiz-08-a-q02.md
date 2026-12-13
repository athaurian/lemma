---
id: calc1-quiz-08-a-q02
course: calc1
academic_year: 2025/2026
term: Odd
assessment_type: quiz
assessment_title: Kuis 8 Kalkulus 1 (Kode A, 21 Nov 2025)
paper_slug: calc1-quiz-08-a
question_number: 2
question_label: 2a-b
points: 35
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- calc_01/quizzes/kuis_08_kode_a.pdf (pp. 2-3)
rubric_files:
- calc_01/quizzes/kuis_08_kode_a.pdf (pp. 2-3)
has_diagram: false
has_illegible: false
audit_notes:
- The source PDF is the combined solution and rubric document. The statement and the official rubric come from the same file.
- The dispatched rubric file solusi_rubrik_kuis_8_kode_a.pdf covers a different Quiz 8 paper (dated 27 Nov 2026), transcribed separately as q04-q06.
- Academic year and term inferred from the printed date 21 Nov 2025. The paper prints no academic year.
- The source solution writes the exponential factor as e^... with the exponent elided. The full exponent is x^2-4x.
duplicate_of: calc1-quiz-08-b-q02
also_appeared_in:
- calc1-quiz-08-b-q02
---

## Problem

2. [35 poin] Hitunglah luas daerah yang dibatasi oleh kurva $f(x) = (2x-4)e^{x^2-4x}$ dan sumbu $x$ pada interval $[1,4]$.

a. Tentukan pada interval mana fungsi $f(x)$ bernilai positif dan pada interval mana bernilai negatif.

b. Berdasarkan jawaban bagian (a), hitung luas daerah yang dibatasi oleh grafik fungsi tersebut dan sumbu $x$.

## Hint

The exponential factor $e^{x^2-4x}$ is always positive, which means the sign of $f$ is the sign of $2x-4$. Split $[1,4]$ at its root and integrate each piece, using $u = x^2-4x$.

## Solution

**Part a.** Since $e^{x^2-4x} > 0$ for every $x$, $f(x) = 0$ exactly when $2x-4 = 0$, that is at $x = 2$. This splits $[1,4]$ into $[1,2)$ and $(2,4]$. Testing one point in each interval:
- $f(1) = (2(1)-4)e^{1^2-4(1)} = -2e^{-3} < 0$, which means $f$ is negative on $\boxed{[1,2)}$.
- $f(3) = (2(3)-4)e^{3^2-4(3)} = 2e^{-3} > 0$, which means $f$ is positive on $\boxed{(2,4]}$.

**Part b.** Because $f$ changes sign at $x=2$, the area is

$$\int_1^4 |f(x)|\,dx = -\int_1^2 f(x)\,dx + \int_2^4 f(x)\,dx.$$

For the antiderivative, substitute $u = x^2-4x$ with $du = (2x-4)\,dx$:

$$\int (2x-4)e^{x^2-4x}\,dx = \int e^u\,du = e^u + C = e^{x^2-4x} + C.$$

Using $u(x) = x^2-4x$, with $u(1) = -3$, $u(2) = -4$ and $u(4) = 0$:

$$-\int_1^2 f(x)\,dx + \int_2^4 f(x)\,dx = -\left[e^u\right]_{-3}^{-4} + \left[e^u\right]_{-4}^{0} = -\left(e^{-4}-e^{-3}\right) + \left(e^{0}-e^{-4}\right) = 1 + e^{-3} - 2e^{-4}.$$

The area is $\boxed{1 + e^{-3} - 2e^{-4}} \approx 1.0132$ square units.

## Rubric Notes

Point weight printed in the source: 35 points, split by the rubric as 5 (intersections) + 10 (sign of each interval) + 10 (integration) + 10 (area).

Official solution (from the source PDF, math in KaTeX):
- a. Titik potong dengan sumbu $x$: $f(x) = (2x-4)e^{x^2-4x} = 0$. Karena $e^{x^2-4x} > 0$, maka faktornya $2x-4 = 0$ dan $x = 2$ merupakan titik potong, artinya interval bisa kita pecah jadi $[1,2)$ dan $(2,4]$.
  - Untuk di $[1,2)$ coba $x=1$: $f(1) = (2(1)-4)e^{1^2-4(1)} = (-2)e^{-3}$ negatif karena $e^{-3} > 0$.
  - Untuk di $(2,4]$ coba $x=3$: $f(3) = (2(3)-4)e^{3^2-4(3)} = (2)e^{-3}$ positif karena $e^{-3} > 0$.
- b. Karena pada $[1,2)$ berada di bawah sumbu $x$, integral tentu nya perlu kita kalikan $-1$, sehingga $\int_1^4 f(x) = -\int_1^2 f(x)\,dx + \int_2^4 f(x)\,dx$. Karena fungsi yang diintegralkan sama kita hitung dulu integral tak tentu nya: $\int f(x)\,dx = \int (2x-4)e^{x^2-4x}\,dx$.
  - Substitusi $u = x^2-4x$, $du = 2x-4\,dx$: $\int (2x-4)\frac{e^u\,du}{2x-4} = \int e^u\,du = e^u + C$.
  - Dengan $u(x) = x^2-4x$: $-\int_1^2 f(x)\,dx + \int_2^4 f(x)\,dx = -\int_{1^2-4(1)}^{2^2-4(2)} e^u\,du + \int_{2^2-4(2)}^{4^2-4(4)} e^u\,du = -\left[e^u\right]_{-3}^{-4} + \left[e^u\right]_{-4}^{0} = -\left(e^{-4}-e^{-3}\right) + \left(e^{0}-e^{-4}\right) = e^{-3} - e^{-4} + 1 - e^{-4} = 1 + e^{-3} - 2e^{-4}$.

Rubrik (verbatim):
- Mencari titik potong:
  - Max 5 poin jika dengan tepat mencari titik potong dengan sumbu x
  - 2 poin jika sudah benar menyamakan fungsi dengan 0 tapi salah mendapat titik potong
- Menentukan positif/negatif interval:
  - Max 10 poin jika sifat positif/negatif kedua interval benar
  - 6 poin jika salah sifat positif/negatif interval salah
  - 3 poin jika titik potong sudah salah sehingga interval salah
- Pengintegralan fungsi
  - Max 10 poin jika dengan benar menghitung integral dengan substitusi
  - 6 poin jika substitusi sudah benar tapi saat diintegralkan hasilnya salah
  - 4 poin jika salah dalam melakukan substitusi
- Luas Daerah:
  - Max 10 poin jika dengan tepat substitusi nilai interval dan mendapatkan hasil akhir yang benar
  - 7 poin jika sudah tepat substitusi interval dan masukkan nilai tapi lupa mengalikan fungsi negatif dengan -1
  - 5 poin jika lupa substitusi nilai interval
  - 3 poin jika pengintegralan sudah salah tapi substitusi interval dan hasil akhir menyesuaikan
