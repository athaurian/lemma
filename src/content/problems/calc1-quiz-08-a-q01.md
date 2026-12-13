---
id: "calc1-quiz-08-a-q01"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 8 Kalkulus 1 (Kode A, 21 Nov 2025)"
paper_slug: "calc1-quiz-08-a"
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
  - "calc_01/quizzes/kuis_08_kode_a.pdf (p. 1)"
rubric_files:
  - "calc_01/quizzes/kuis_08_kode_a.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source PDF is the combined solution and rubric document, so the statement and the official rubric come from the same file."
  - "The dispatched rubric file solusi_rubrik_kuis_8_kode_a.pdf covers a different Quiz 8 paper (dated 27 Nov 2026), transcribed separately as q04-q06."
  - "Academic year and term inferred from the printed date 21 Nov 2025. The paper prints no academic year."
---

## Problem

1. [25 poin] Tentukan nilai $c$ pada interval $[0,2]$ yang memenuhi Mean Value Theorem untuk integral pada fungsi berikut:

$$f(x) = x^3 - 3x^2 + 2x$$

## Hint

The Mean Value Theorem for integrals guarantees a point $c \in (0,2)$ where $f(c)$ equals the average value $\frac{1}{2-0}\int_0^2 f(x)\,dx$. Compute that average first, then solve $f(c)$ equal to it.

## Solution

The average value of $f$ on $[0,2]$ is

$$\frac{1}{2-0}\int_0^2 (x^3 - 3x^2 + 2x)\,dx = \frac12\left[\frac{x^4}{4} - x^3 + x^2\right]_0^2 = \frac12\left(4 - 8 + 4\right) = 0.$$

So $c$ must satisfy $f(c) = 0$:

$$c^3 - 3c^2 + 2c = 0 \iff c(c^2 - 3c + 2) = 0 \iff c(c-1)(c-2) = 0,$$

giving $c = \boxed{0}$, $c = \boxed{1}$ or $c = \boxed{2}$. The theorem guarantees a point in the open interval $(0,2)$, where $c = 1$ is the interior value. The endpoints $c = 0$ and $c = 2$ also satisfy $f(c) = 0$ on the closed interval $[0,2]$ and are listed in the official solution.

## Rubric Notes

Point weight printed in the source: 25 points, split as 15 for the average value and 10 for finding $c$.

Official solution (from the source PDF, math in KaTeX):
- Kita hitung nilai rata-rata integral nya dengan $\frac{1}{2-0}\int_0^2 x^3 - 3x^2 + 2x\,dx = \frac12\left[\frac14 x^4 - x^3 + x^2\right]_0^2 = \frac12\left(\frac14(2)^4 - (2)^3 + (2)^2 - (0)\right) = \frac12(4-8+4) = 0$.
- Kita cari $c$ dengan samakan ke nilai rata-rata, $f(c) = 0$, $c^3 - 3c^2 + 2c = 0$, $c(c^2 - 3c + 2) = 0$, $c(c-1)(c-2) = 0$, $c = 0$, $c = 1$, $c = 2$.

Rubrik (verbatim):
- Hitung rata-rata integral:
  - Max 15 poin jika perhitungan rata-rata integral tepat
  - 10 poin jika integral lupa dikali dengan $1/(2-0)$ sehingga rata-rata salah
  - 9 poin jika integral nya tepat tapi salah ketika dimasukkan nilai interval
  - 7 poin jika salah hitung integral tapi rumus nya benar
- Mencari nilai c:
  - Max 10 poin jika dapat semua nilai c yang sesuai
  - 7 poin jika salah hitung tapi dapat 1-2 nilai c benar
  - 4 poin jika nilai rata-rata sudah salah sehingga salah ketika mencari nilai c
