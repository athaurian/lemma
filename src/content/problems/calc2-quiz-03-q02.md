---
id: "calc2-quiz-03-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 3 Kalkulus 2 (6 Maret 2026)"
paper_slug: "calc2-quiz-03"
question_number: 2
question_label: "1B"
points: 30
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 3 Paket B.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 3 Paket B.pdf (p. 1)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: the official solution sheet is the only source, and it prints the problem statement above each solution."
  - "Academic year and term inferred from the printed date (6 Maret 2026) as 2025/2026 Even."
---

## Problem

Selidiki apakah deret berikut konvergen absolut, konvergen kondisional, atau divergen.

$$\sum_{n=1}^{\infty} (-1)^n \frac{(3n)!}{2025^n (n!)^2}$$

## Hint

Apply the ratio test to the absolute values. The factorial quotient leaves a cubic over a quadratic, so the ratio grows without bound.

## Solution

Write $a_n = (-1)^n \dfrac{(3n)!}{2025^n (n!)^2}$. Then

$$|a_n| = \frac{(3n)!}{2025^n (n!)^2}$$

and

$$\frac{|a_{n+1}|}{|a_n|} = \frac{(3n+3)(3n+2)(3n+1)}{2025(n+1)^2} = \frac{3(3n+2)(3n+1)}{2025(n+1)} = \frac{27n^2+27n+6}{2025n+2025}.$$

As $n \to \infty$ the ratio grows without bound, so $\rho = \infty > 1$. By the ratio test $\sum |a_n|$ diverges, and $|a_n|$ increases without bound, so $a_n$ does not tend to zero. The series diverges.

## Rubric Notes

Point weight printed in the source: 30 points.

Official solution, verbatim (math in KaTeX):

- $\rho = \lim_{n \to \infty} \frac{3(3n+1)(3n+2)}{2025(n+1)} = \lim_{n \to \infty} \frac{27n^2+27n+6}{2025n+2025} = \infty$
- Karena $\rho > 1$, maka menurut absolute ratio test $\sum_{n=1}^{\infty} (-1)^n \frac{(3n)!}{2025^n (n!)^2}$ Divergen

Re-checked with SymPy: the ratio limit is $\infty$.