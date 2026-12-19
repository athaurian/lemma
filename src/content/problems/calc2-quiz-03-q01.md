---
id: "calc2-quiz-03-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 3 Kalkulus 2 (6 Maret 2026)"
paper_slug: "calc2-quiz-03"
question_number: 1
question_label: "1A"
points: 30
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 3 Paket A.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 3 Paket A.pdf (p. 1)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: the official solution sheet is the only source, and it prints the problem statement above each solution."
  - "Academic year and term inferred from the printed date (6 Maret 2026) as 2025/2026 Even."
---

## Problem

Selidiki apakah deret berikut konvergen absolut, konvergen kondisional, atau divergen.

$$\sum_{n=1}^{\infty} (-1)^n \frac{(2n)!}{2026^n (n!)^2}$$

## Hint

Apply the ratio test to the absolute values of the terms, and simplify the factorials before taking the limit.

## Solution

Write $a_n = (-1)^n \dfrac{(2n)!}{2026^n (n!)^2}$. Then

$$|a_n| = \frac{(2n)!}{2026^n (n!)^2}$$

and the ratio of consecutive absolute values is

$$\frac{|a_{n+1}|}{|a_n|} = \frac{(2n+2)!}{2026^{n+1}((n+1)!)^2} \cdot \frac{2026^n (n!)^2}{(2n)!} = \frac{(2n+2)(2n+1)}{2026(n+1)^2} = \frac{2(2n+1)}{2026(n+1)}.$$

Taking the limit,

$$\rho = \lim_{n \to \infty} \frac{|a_{n+1}|}{|a_n|} = \frac{4}{2026} = \frac{2}{1013} < 1.$$

By the absolute ratio test $\sum |a_n|$ converges, so the series converges absolutely. It is therefore not merely conditionally convergent, and it does not diverge.

## Rubric Notes

Point weight printed in the source: 30 points.

Official solution, verbatim (math in KaTeX): Karena $\rho = \frac{2}{1013} < 1$, maka menurut absolute ratio test $\sum_{n=1}^{\infty} (-1)^n \frac{(2n)!}{2026^n (n!)^2}$ konvergen absolut.

Re-checked with SymPy: the ratio limit is exactly $\frac{2}{1013}$.