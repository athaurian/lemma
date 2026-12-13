---
id: calc1-quiz-08-b-q02
course: calc1
academic_year: 2025/2026
term: Odd
assessment_type: quiz
assessment_title: Kuis 8 Kalkulus 1 (Kode B, 21 Nov 2025)
paper_slug: calc1-quiz-08-b
question_number: 2
question_label: 2a-b
points: 35
language: id
topics:
- integral-applications
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: rubric-verified
rubric_typo_suspected: true
source_files:
- calc_01/quizzes/kuis_08_kode_b.pdf (pp. 2-3)
rubric_files:
- calc_01/quizzes/kuis_08_kode_b.pdf (pp. 2-3)
has_diagram: false
has_illegible: false
audit_notes:
- The source PDF is the combined solution and rubric document, so the statement and the official rubric come from the same file.
- The dispatched rubric file solusi_rubrik_kuis_8_kode_b.pdf covers a different Quiz 8 paper (dated 27 Nov 2026, different problems) and was not used.
- Academic year and term inferred from the printed date 21 Nov 2025. The paper prints no academic year.
- The source solution elides the exponent in the sentence e^... > 0. The full exponent is x^2+2x.
- The source solution evaluates f(-2) as (-2)e^2. The exponent is (-2)^2+2(-2) = 0, so f(-2) = -2, and the printed e^2 is a typo that does not change the sign conclusion.
duplicate_of: null
also_appeared_in:
- calc1-quiz-08-a-q02
---

## Problem

2. [35 poin] Hitunglah luas daerah yang dibatasi oleh kurva $f(x) = (2x+2)e^{x^2+2x}$ dan sumbu $x$ pada interval $[-3,0]$.

a. Tentukan pada interval mana fungsi $f(x)$ bernilai positif dan pada interval mana bernilai negatif.

b. Berdasarkan jawaban bagian (a), hitung luas daerah yang dibatasi oleh grafik fungsi tersebut dan sumbu $x$.

## Hint

The exponential factor $e^{x^2+2x}$ is always positive, which means the sign of $f$ follows the sign of $2x+2$. After finding the root, integrate $|f|$ over the two subintervals of $[-3,0]$ with the substitution $u = x^2+2x$.

## Solution

**Part a.** Since $e^{x^2+2x} > 0$ for every $x$, $f(x) = 0$ exactly when $2x+2 = 0$, that is at $x = -1$. This splits $[-3,0]$ into $[-3,-1)$ and $(-1,0]$. Testing one point in each interval:
- $f(-2) = (2(-2)+2)e^{(-2)^2+2(-2)} = -2e^{0} = -2 < 0$, and $f$ is negative on $\boxed{[-3,-1)}$.
- $f(0) = (2(0)+2)e^{0^2+2(0)} = 2e^{0} = 2 > 0$, and $f$ is positive on $\boxed{(-1,0]}$.

**Part b.** Because $f$ changes sign at $x=-1$, the area is

$$\int_{-3}^{0} |f(x)|\,dx = -\int_{-3}^{-1} f(x)\,dx + \int_{-1}^{0} f(x)\,dx.$$

For the antiderivative, substitute $u = x^2+2x$ with $du = (2x+2)\,dx$:

$$\int (2x+2)e^{x^2+2x}\,dx = \int e^u\,du = e^u + C = e^{x^2+2x} + C.$$

Using $u(x) = x^2+2x$, with $u(-3) = 3$, $u(-1) = -1$ and $u(0) = 0$:

$$-\int_{-3}^{-1} f(x)\,dx + \int_{-1}^{0} f(x)\,dx = -\left[e^u\right]_{3}^{-1} + \left[e^u\right]_{-1}^{0} = -\left(e^{-1}-e^{3}\right) + \left(e^{0}-e^{-1}\right) = 1 + e^3 - 2e^{-1}.$$

The area is $\boxed{1 + e^3 - 2e^{-1}} \approx 20.3497$ square units.

## Rubric Notes

Point weight printed in the source: 35 points, split by the rubric as 5 (intersections) + 10 (sign of each interval) + 10 (integration) + 10 (area).

Official solution (from the source PDF, math in KaTeX):
- a. Pertama kita lihat apakah ada titik potong antara $f(x)$ dengan sumbu x, jika ada berarti ada kemungkinan daerah kurva di bawah sumbu x. $f(x) = (2x+2)e^{x^2+2x} = 0$. Karena $e^{x^2+2x} > 0$, maka faktor nya $2x+2 = 0$. $x = -1$ merupakan titik potong, artinya interval bisa kita pecah jadi $[-3,-1)$ dan $(-1,0]$. Untuk masing-masing interval kita uji sembarang titik untuk cek apakah dibawah sumbu x. Untuk di $[-3,-1)$ kita coba masukkan $x=-2$: $f(-2) = (2(-2)+2)e^{(-2)^2+2(-2)} = (-2)e^{2}$ Negatif karena $e^{x^2+2x} > 0$. Untuk di $(-1,0]$ kita coba masukkan $x=0$: $f(0) = (2(0)+2)e^{0^2+2(0)} = (2)e^{0} = 2$ Positif.
- b. Karena pada $[-3,-1)$ berada di bawah sumbu x integral tentu nya perlu kita kalikan $-1$. Sehingga $\int_{-3}^{0} f(x)\,dx = -\int_{-3}^{-1} f(x)\,dx + \int_{-1}^{0} f(x)\,dx$. Karena fungsi yang diintegralkan sama kita hitung dulu integral tak tentu nya: $\int f(x)\,dx = \int (2x+2)e^{x^2+2x}\,dx$. Substitusi $u = x^2+2x$, $du = 2x+2\,dx$: $\int (2x+2)\frac{e^u\,du}{2x+2} = \int e^u\,du = e^u + C$. Kita masukkan lagi ke integral tentu nya dengan substitusi interval dengan $u(x) = x^2+2x$: $-\int_{-3}^{-1} f(x)\,dx + \int_{-1}^{0} f(x)\,dx = -\int_{(-3)^2+2(-3)}^{(-1)^2+2(-1)} e^u\,du + \int_{(-1)^2+2(-1)}^{0^2+2(0)} e^u\,du = -\left[e^u\right]_{3}^{-1} + \left[e^u\right]_{-1}^{0} = -\left(e^{-1}-e^{3}\right) + \left(e^{0}-e^{-1}\right) = 1 + e^3 - 2e^{-1}$.

[Verification Note: SymPy confirms the final area $1 + e^3 - 2e^{-1}$. The printed step $f(-2) = (-2)e^2$ is a typo for $(-2)e^0 = -2$ because $(-2)^2+2(-2) = 0$. The conclusion that $f$ is negative on $[-3,-1)$ is correct either way.]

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
