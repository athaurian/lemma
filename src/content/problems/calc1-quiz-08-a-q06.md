---
id: "calc1-quiz-08-a-q06"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 8 Kalkulus 1 (Kode A, 27 Nov 2026)"
paper_slug: "calc1-quiz-08-a-2026"
question_number: 3
question_label: "3"
points: 30
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_8_kode_a.pdf (p. 6)"
rubric_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_8_kode_a.pdf (pp. 6-7)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The same PDF carries the statement, the official solution and the rubric."
  - "The 2025 Quiz 8 Kode A paper archived as calc_01/quizzes/kuis_08_kode_a.pdf is a different paper and is transcribed as q01-q03."
  - "Academic year and term inferred from the printed date 27 Nov 2026."
  - "The solution page embeds a plot of y = ln(x) that text extraction could not inspect, so no diagram is reproduced."
---

## Problem

3. [30 poin] Diberikan daerah $R$ yang dibatasi oleh kurva $y = \ln(x)$, sumbu-$x$, dan garis vertikal $x = e$. Daerah $R$ diputar terhadap sumbu-$y$. Hitung volume benda putar tersebut.

## Hint

Use cylindrical shells around the $y$-axis. A vertical slice at $x$ has radius $x$ and height $\ln x$, and integration by parts with $u = \ln x$ and $dv = x\,dx$ computes the resulting integral $\int x\ln x\,dx$.

## Solution

The region lies above the $x$-axis between $x = 1$ (where $\ln x = 0$) and $x = e$. A vertical slice at $x$ has radius $x$ and height $\ln x$, and the shell method formula reads

$$V = 2\pi\int_1^e x\ln x\,dx.$$

Integrate by parts with $u = \ln x$ and $dv = x\,dx$, then $du = \frac{dx}{x}$ and $v = \frac{x^2}{2}$:

$$\int x\ln x\,dx = \frac{x^2}{2}\ln x - \int \frac{x^2}{2}\cdot\frac{1}{x}\,dx = \frac{x^2}{2}\ln x - \frac{x^2}{4}.$$

Evaluating at the bounds,

$$\int_1^e x\ln x\,dx = \left[\frac{x^2}{2}\ln x - \frac{x^2}{4}\right]_1^e = \left(\frac{e^2}{2} - \frac{e^2}{4}\right) - \left(0 - \frac14\right) = \frac{e^2}{4} + \frac14 = \frac{e^2+1}{4}.$$

The volume is

$$V = 2\pi\cdot\frac{e^2+1}{4} = \boxed{\frac{(e^2+1)\pi}{2}} \approx 13.18.$$

As a cross-check with washers around the $y$-axis, at height $y$ the outer radius is $e$ and the inner radius is $e^y$, for $0 \le y \le 1$. The resulting integral is $\pi\int_0^1 (e^2 - e^{2y})\,dy = \pi\left[e^2y - \frac{e^{2y}}{2}\right]_0^1 = \frac{(e^2+1)\pi}{2}$.

## Rubric Notes

The source prints 30 points, split by the rubric into 10 for setting up the volume integral, 14 for computing it and 6 for the bound evaluation and final result.

Official solution (from the source PDF, math in KaTeX):
- $V = 2\pi\int_1^e x\ln(x)\,dx$
- Gunakan integral parsial dengan $u = \ln(x) \to du = \frac{dx}{x}$ dan $dv = x\,dx \to v = \frac{x^2}{2}$
- $\int_1^e x\ln(x)\,dx = \left[\frac{x^2}{2}\ln(x) - \frac{x^2}{4}\right]_1^e = \left(\frac{e^2}{2} - \frac{e^2}{4}\right) - \left(0 - \frac14\right) = \frac{e^2}{4} + \frac14$
- $V = 2\pi\left(\frac{e^2+1}{4}\right) = \frac{(e^2+1)\pi}{2}$

Rubrik (verbatim):
- Menyusun integral volume (max 10):
  - Max 10 poin jika integral volumenya benar dengan salah satu metode:
    - Kulit silinder: $V = 2\pi\int_1^e x\ln(x)\,dx$
    - Cakram: $V = \pi\int_0^1 e^2 - e^{2y}\,dy$
  - 8 poin jika metodenya benar tetapi lupa konstanta (2π atau π)
  - 7 poin jika metodenya benar tetapi batasnya salah
  - 5 poin jika jari-jari atau tinggi salah
  - 4 poin jika memutar terhadap sumbu-x
- Menghitung Integral (max 14):
  - Max 14 poin jika integralnya dihitung dengan cara yang valid dan hasilnya benar
  - 11 poin jika teknik dan semua komponennya benar tetapi hasil integralnya salah
  - 9 poin jika tekniknya benar tetapi ada komponen yang salah (misalnya du atau v salah)
  - 6 poin jika teknik yang dipilih kurang tepat tetapi rumusnya dipakai dengan benar
- Evaluasi batas dan hasil akhir (max 6):
  - Max 6 poin jika evaluasi batasnya benar dan hasil akhirnya
  - 4 poin jika integralnya benar tetapi evaluasi batasnya salah
  - 3 poin jika integral sebelumnya sudah salah, tetapi evaluasi dan perhitungannya benar
- Total: 30
