---
id: "calc2-quiz-01-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 1 Kalkulus 2 (13 Feb 2026) - Paket A"
paper_slug: "calc2-quiz-01-a"
question_number: 4
question_label: "Bonus"
points: 5
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 1 Paket A.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 1 Paket A.pdf (p. 2)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source. It prints the problem statement above its solution, and the Problem section is recovered from it."
  - "Paket A and Paket B are two versions (Kode Soal) of one quiz. Each is filed as its own paper."
  - "Academic year and term inferred from the printed date (13 Feb 2026) as 2025/2026 Even."
---

## Problem

Evaluasi integral tak wajar berikut ini. Tentukan apakah integralnya konvergen atau divergen.

$$\int_0^\infty \frac{1}{(x^2+9)^{3/2}} \, dx$$

## Hint

Use the trigonometric substitution $x = 3\tan\theta$ and take the limit of the definite integral $\int_0^t$ as $t \to \infty$.

## Solution

With $x = 3\tan\theta$ we get $dx = 3\sec^{2}\theta\,d\theta$ and $(x^{2}+9)^{3/2} = (9\sec^{2}\theta)^{3/2} = 27\sec^{3}\theta$, so

$$\int \frac{dx}{(x^{2}+9)^{3/2}} = \int \frac{3\sec^{2}\theta}{27\sec^{3}\theta}\,d\theta = \frac{1}{9}\int \cos\theta\,d\theta = \frac{1}{9}\sin\theta + C = \frac{x}{9\sqrt{x^{2}+9}} + C.$$

Then

$$\int_0^\infty \frac{dx}{(x^{2}+9)^{3/2}} = \lim_{t \to \infty} \frac{1}{9}\left[\frac{x}{\sqrt{x^{2}+9}}\right]_0^t = \frac{1}{9}\lim_{t \to \infty} \frac{t}{t\sqrt{1+\frac{9}{t^{2}}}} = \frac{1}{9}.$$

The limit is finite, so the integral converges to $\frac{1}{9}$.

## Rubric Notes

Point weight printed in the source: 5 points.

Official solution, verbatim (math in KaTeX):

$$\int_0^\infty\frac{1}{(x^2+9)^{3/2}}dx = \lim_{t\to\infty}\int_0^t\frac{1}{(x^2+9)^{3/2}}dx$$

Misalkan: $x = 3\tan\theta \implies dx = 3\sec^2\theta\,d\theta$

$$\int\frac{1}{(x^2+9)^{3/2}}dx = \int\frac{3\sec^2\theta}{27\sec^3\theta}d\theta = \frac{1}{9}\int\cos\theta\,d\theta = \frac{1}{9}\sin\theta + C = \frac{1}{9}\frac{x}{\sqrt{x^2+9}} + C$$

$$\lim_{t\to\infty}\int_0^t\frac{dx}{(x^2+9)^{3/2}} = \lim_{t\to\infty}\frac{1}{9}\left[\frac{x}{\sqrt{x^2+9}}\right]_0^t = \lim_{t\to\infty}\frac{1}{9}\left(\frac{t}{\sqrt{t^2+9}}-0\right)$$

$$= \lim_{t\to\infty}\frac{1}{9}\frac{t}{t\sqrt{1+\frac{9}{t^2}}} = \frac{1}{9}\lim_{t\to\infty}\frac{1}{\sqrt{1+\frac{9}{t^2}}} = \frac{1}{9}$$
