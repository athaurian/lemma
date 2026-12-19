---
id: "calc2-quiz-03-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 3 Kalkulus 2 (6 Maret 2026)"
paper_slug: "calc2-quiz-03"
question_number: 6
question_label: "3B"
points: 30
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 3 Paket B.pdf (pp. 4-5)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 3 Paket B.pdf (pp. 4-5)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: the official solution sheet is the only source, and it prints the problem statement above each solution."
  - "Academic year and term inferred from the printed date (6 Maret 2026) as 2025/2026 Even."
---

## Problem

Tentukan deret Maclaurin hingga orde (term) ke-4 untuk fungsi berikut ini.

$$f(x) = e^{-2x} \sin(x)$$

## Hint

Differentiate four times and evaluate at $x = 0$, or multiply the Maclaurin series of $e^{-2x}$ and $\sin x$ and keep terms through $x^4$.

## Solution

Differentiating,

$$f'(x) = e^{-2x}(\cos x - 2\sin x), \quad f''(x) = e^{-2x}(3\sin x - 4\cos x),$$

$$f'''(x) = e^{-2x}(11\cos x - 2\sin x), \quad f^{(4)}(x) = e^{-2x}(7\sin x - 24\cos x).$$

At $x = 0$,

$$f(0) = 0, \quad f'(0) = 1, \quad f''(0) = -4, \quad f'''(0) = 11, \quad f^{(4)}(0) = -24.$$

The degree-4 Maclaurin polynomial is

$$f(x) \approx f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \frac{f'''(0)}{3!}x^3 + \frac{f^{(4)}(0)}{4!}x^4,$$

so

$$f(x) \approx x - 2x^2 + \frac{11}{6}x^3 - x^4.$$

As a check, multiply the standard series. With $e^{-2x} = 1 - 2x + 2x^2 - \frac{4}{3}x^3 + \frac{2}{3}x^4 + \cdots$ and $\sin x = x - \frac{x^3}{6} + \cdots$, the terms through $x^4$ give

$$x - 2x^2 + \left(2 - \frac{1}{6}\right)x^3 + \left(-\frac{4}{3} + \frac{2}{6}\right)x^4 = x - 2x^2 + \frac{11}{6}x^3 - x^4.$$

## Rubric Notes

Point weight printed in the source: 30 points.

Official solution, verbatim (math in KaTeX): $f(x) \approx x - 2x^2 + \frac{11}{6}x^3 - x^4$.

Re-checked with SymPy: the degree-4 series of $e^{-2x}\sin x$ matches the polynomial.