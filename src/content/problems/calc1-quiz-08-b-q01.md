---
id: "calc1-quiz-08-b-q01"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 8 Kalkulus 1 (Kode B, 21 Nov 2025)"
paper_slug: "calc1-quiz-08-b"
question_number: 1
question_label: "1"
points: 25
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/kuis_08_kode_b.pdf (p. 1)"
rubric_files:
  - "calc_01/quizzes/kuis_08_kode_b.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source PDF is the combined solution and rubric document, so the statement and the official rubric come from the same file."
  - "The dispatched rubric file solusi_rubrik_kuis_8_kode_b.pdf covers a different Quiz 8 paper (dated 27 Nov 2026, different problems) and was not used."
  - "Academic year and term inferred from the printed date 21 Nov 2025. The paper prints no academic year."
---

## Problem

1. [25 poin] Tentukan nilai $c$ pada interval $[0,2]$ yang memenuhi Mean Value Theorem untuk integral pada fungsi berikut:

$$f(x) = x^3 - \frac{3}{2}x^2$$

## Hint

The Mean Value Theorem for integrals guarantees a point $c \in (0,2)$ where $f(c)$ equals the average value $\frac{1}{2-0}\int_0^2 f(x)\,dx$. Compute that average first, then solve $f(c)$ equal to it.

## Solution

The average value of $f$ on $[0,2]$ is

$$\frac{1}{2-0}\int_0^2 \left(x^3 - \frac{3}{2}x^2\right)dx = \frac12\left[\frac{x^4}{4} - \frac{x^3}{2}\right]_0^2 = \frac12\left(\frac{2^4}{4} - \frac{2^3}{2} - 0\right) = \frac12(4 - 4) = 0.$$

So $c$ must satisfy $f(c) = 0$:

$$c^3 - \frac{3}{2}c^2 = 0 \iff c^2\left(c - \frac{3}{2}\right) = 0,$$

giving $c = \boxed{0}$ or $c = \boxed{\frac{3}{2}}$. The theorem guarantees a point in the open interval $(0,2)$, where $c = \frac32$ is the interior value. The endpoint $c = 0$ also satisfies $f(c) = 0$ on the closed interval $[0,2]$ and is listed in the official solution.

## Rubric Notes

Point weight printed in the source: 25 points, split as 15 for the average value and 10 for finding $c$.

Official solution (from the source PDF, math in KaTeX):
- Kita hitung nilai rata-rata integral nya dengan $\frac{1}{2-0}\int_0^2 x^3 - \frac32 x^2\,dx = \frac12\left[\frac14 x^4 - \frac12 x^3\right]_0^2 = \frac12\left(\frac14(2)^4 - \frac12(2)^3 - (0)\right) = \frac12(4-4) = 0$.
- Kita cari $c$ dengan samakan ke nilai rata-rata: $f(c) = 0$, $c^3 - \frac32 c^2 = 0$, $c^2\left(c - \frac32\right) = 0$, $c = 0$, $c = \frac32$.

Rubrik (verbatim):
- Hitung rata-rata integral:
  - Max 15 poin jika perhitungan rata-rata integral tepat
  - 10 poin jika integral lupa dikali dengan $1/(2-0)$ sehingga rata-rata salah
  - 9 poin jika integral nya tepat tapi salah ketika dimasukkan nilai interval
  - 7 poin jika salah hitung integral tapi rumus nya benar
- Mencari nilai c:
  - Max 10 poin jika dapat semua nilai c yang sesuai
  - 7 poin jika salah hitung tapi dapat satu nilai c benar
  - 4 poin jika nilai rata-rata sudah salah sehingga salah ketika mencari nilai c
