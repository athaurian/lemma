---
id: "calc2-quiz-01-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 1 Kalkulus 2 (13 Feb 2026) - Paket B"
paper_slug: "calc2-quiz-01-b"
question_number: 1
question_label: "1a"
points: 30
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 1 Paket B.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 1 Paket B.pdf (p. 1)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source. It prints the problem statement above its solution, and the Problem section is recovered from it."
  - "Paket A and Paket B are two versions (Kode Soal) of one quiz. Each is filed as its own paper."
  - "Academic year and term inferred from the printed date (13 Feb 2026) as 2025/2026 Even."
---

## Problem

Gunakan Aturan Lhopital untuk menghitung nilai limit berikut!

$$\lim_{x \to 0} \frac{3x^{2} - \sin^{2}(x)}{x^{3} + x^{2}}$$

## Hint

Both the numerator and the denominator equal $0$ at $x = 0$. Apply L'Hôpital's rule twice, using $2\sin(x)\cos(x) = \sin(2x)$ to simplify the numerator after the first application.

## Solution

The limit has the indeterminate form $\frac{0}{0}$. Applying L'Hôpital's rule once,

$$\lim_{x \to 0} \frac{3x^{2} - \sin^{2}(x)}{x^{3} + x^{2}} = \lim_{x \to 0} \frac{6x - 2\sin(x)\cos(x)}{3x^{2} + 2x} = \lim_{x \to 0} \frac{6x - \sin(2x)}{3x^{2} + 2x}.$$

The right side is again $\frac{0}{0}$, so apply L'Hôpital's rule a second time:

$$\lim_{x \to 0} \frac{6 - 2\cos(2x)}{6x + 2} = \frac{6 - 2(1)}{0 + 2} = \frac{4}{2} = 2.$$

So the limit is $2$.

## Rubric Notes

Point weight printed in the source: 30 points.

Official solution, verbatim (math in KaTeX):

Apply Lhopital

$$\lim_{x\to 0}\frac{3x^2-\sin^2(x)}{x^3+x^2} = \lim_{x\to 0}\frac{6x-2\sin(x)\cos(x)}{3x^2+2x} = \lim_{x\to 0}\frac{6x-\sin(2x)}{3x^2+2x}$$

$$= \lim_{x\to 0}\frac{6-2\cos(2x)}{6x+2}$$

$$= \frac{6-2(1)}{6(0)+2} = \frac{4}{2} = 2$$
