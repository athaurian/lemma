---
id: "calc1-quiz-08-a-q04"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 8 Kalkulus 1 (Kode A, 27 Nov 2026)"
paper_slug: "calc1-quiz-08-a-2026"
question_number: 1
question_label: "1"
points: 30
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_8_kode_a.pdf (p. 1)"
rubric_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_8_kode_a.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The same PDF carries the statement, the official solution and the rubric."
  - "The 2025 Quiz 8 Kode A paper archived as calc_01/quizzes/kuis_08_kode_a.pdf is a different paper and is transcribed as q01-q03."
  - "Academic year and term inferred from the printed date 27 Nov 2026."
---

## Problem

1. [30 poin] Daerah $R$ dibatasi oleh kurva $f(x) = \frac{\pi}{2}x$ dan $g(x) = \arcsin(x)$ dalam interval $0 \le x \le 1$, di mana $f(x) > g(x)$ di sepanjang interval tersebut. Hitunglah luas daerah $R$.

## Hint

The area is the integral of the upper curve minus the lower curve. Split it into two integrals. The first, $\int (\pi/2)x\,dx$, is immediate. For $\int \arcsin x\,dx$ use integration by parts and then the substitution $w = 1 - x^2$.

## Solution

Since $f$ lies above $g$ on $[0,1]$, the area is

$$L = \int_0^1 \left(\frac{\pi}{2}x - \arcsin x\right) dx = \int_0^1 \frac{\pi}{2}x\,dx - \int_0^1 \arcsin x\,dx.$$

The first integral is

$$\int_0^1 \frac{\pi}{2}x\,dx = \frac{\pi}{2}\left[\frac{x^2}{2}\right]_0^1 = \frac{\pi}{4}.$$

For the second, integrate by parts with $u = \arcsin x$ and $dv = dx$, so $du = \frac{dx}{\sqrt{1-x^2}}$ and $v = x$:

$$\int \arcsin x\,dx = x\arcsin x - \int \frac{x}{\sqrt{1-x^2}}\,dx.$$

Substitute $w = 1 - x^2$, $dw = -2x\,dx$:

$$\int \frac{x}{\sqrt{1-x^2}}\,dx = -\frac12\int w^{-1/2}\,dw = -\sqrt{w} = -\sqrt{1-x^2}.$$

Evaluating at the bounds,

$$\int_0^1 \arcsin x\,dx = \left[x\arcsin x + \sqrt{1-x^2}\right]_0^1 = \left(\frac{\pi}{2} + 0\right) - (0 + 1) = \frac{\pi}{2} - 1.$$

The area is

$$L = \frac{\pi}{4} - \left(\frac{\pi}{2} - 1\right) = \boxed{1 - \frac{\pi}{4}} \approx 0.2146.$$

The numeric value of the area is about $0.2146$, which matches a direct numerical integration of $\frac{\pi}{2}x - \arcsin x$ over $[0,1]$.

## Rubric Notes

The source prints 30 points, split by the rubric into 5 for setting up the integral, 5 for the first integral, 15 for the arcsin integral and 5 for the final result.

Official solution (from the source PDF, math in KaTeX):
- $L = \int_0^1 \frac{\pi}{2}x - \arcsin(x)\,dx = \int_0^1 \frac{\pi}{2}x\,dx - \int_0^1 \arcsin(x)\,dx$
- $\int_0^1 \frac{\pi}{2}x\,dx = \frac{\pi}{2}\left[\frac{x^2}{2}\right]_0^1 = \frac{\pi}{4}$
- Hitung integral arcsin dengan integral parsial: $u = \arcsin(x) \to du = \frac{dx}{\sqrt{1-x^2}}$ dan $dv = dx \to v = x$
- $\int \arcsin(x)\,dx = x\arcsin(x) - \int \frac{x}{\sqrt{1-x^2}}\,dx$
- Substitusi $w = 1 - x^2 \to dw = -2x$
- $\int \frac{x}{\sqrt{1-x^2}}\,dx = -\frac12\int w^{-1/2}\,dw = -\sqrt{w} = -\sqrt{1-x^2}$
- $\int_0^1 \arcsin(x)\,dx = \left[x\arcsin(x) + \sqrt{1-x^2}\right]_0^1 = \left(\frac{\pi}{2} + 0\right) - (0 + 1) = \frac{\pi}{2} - 1$
- $L = \frac{\pi}{4} - \left(\frac{\pi}{2} - 1\right) = -\frac{\pi}{4} + 1$

Rubrik (verbatim):
- Menyusun integral luas (max 5):
  - Max 5 poin jika batas 0 sampai 1 dan selisih kurva (f − g) benar
  - 3 poin jika selisih kurva terbalik (g − f)
  - 3 poin jika salah satu batas salah
- Menghitung $\int_0^1 \frac{\pi}{2}x\,dx$ (max 5):
  - Max 5 poin jika hasil benar
  - 3 poin jika integral benar tapi salah evaluasi batas
- Menghitung $\int_0^1 \arcsin(x)\,dx$ (max 15):
  - Max 15 poin jika cara dan hasil benar
  - 13 poin jika integral parsial benar dan substitusi benar tetapi hasil integral salah atau evaluasi batas salah
  - 12 poin jika integral parsial benar tapi subtitusi salah
  - 10 poin jika pilihan $u$ dan $dv$ benar tetapi $du$ atau $v$ salah, sehingga integral sisanya salah
  - 8 poin jika integral parsial benar tetapi tidak menyelesaikan $\int \frac{x}{\sqrt{1-x^2}}\,dx$
  - 5 poin jika pilihan $u$ dan $dv$ kurang tepat tetapi rumus parsial dipakai dengan benar
- Note: Jika langsung tulis hasil integral arcsin(x) tanpa cara/penjelasan, beri 3 poin
- Hasil akhir (max 5):
  - Max 5 poin jika semua bagian digabung dengan benar
  - 3 poin jika salah sedikit saat menggabungkan
  - 3 poin jika integral sebelumnya sudah salah tetapi perhitungannya benar
- Total: 30
