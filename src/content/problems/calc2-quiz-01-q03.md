---
id: "calc2-quiz-01-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 1 Kalkulus 2 (13 Feb 2026) - Paket A"
paper_slug: "calc2-quiz-01-a"
question_number: 3
question_label: "2a"
points: 35
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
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
  - "The source wording says 'limit berikut' where the expression is an improper integral. The statement is kept verbatim."
---

## Problem

Tentukan Konvergensi ATAU Divergensi dari limit berikut!

$$\int_{2/\pi}^{\infty} \frac{\sin(1/x)}{x^{2}} \, dx$$

## Hint

Write the improper integral as $\lim_{t \to \infty} \int_{2/\pi}^{t}$ and substitute $u = 1/x$, so $-du = \frac{1}{x^{2}}\,dx$.

## Solution

$$\int_{2/\pi}^{\infty} \frac{\sin(1/x)}{x^{2}}\,dx = \lim_{t \to \infty} \int_{2/\pi}^{t} \frac{\sin(1/x)}{x^{2}}\,dx.$$

With $u = 1/x$ we get $-du = \frac{1}{x^{2}}\,dx$. The bounds become $x = \frac{2}{\pi} \implies u = \frac{\pi}{2}$ and $x = t \implies u = \frac{1}{t}$. Hence

$$\lim_{t \to \infty} \int_{\pi/2}^{1/t} -\sin(u)\,du = \lim_{t \to \infty} \int_{1/t}^{\pi/2} \sin(u)\,du = \lim_{t \to \infty} \left[-\cos(u)\right]_{1/t}^{\pi/2}$$

$$= \lim_{t \to \infty} \left(-\cos\left(\frac{\pi}{2}\right) + \cos\left(\frac{1}{t}\right)\right) = 0 + \cos(0) = 1.$$

The improper integral has a finite value, so it converges to $1$.

## Rubric Notes

Point weight printed in the source: 35 points.

Official solution, verbatim (math in KaTeX):

$$\int_{2/\pi}^{\infty}\frac{\sin(1/x)}{x^2}dx = \lim_{t\to\infty}\int_{2/\pi}^{t}\frac{\sin(1/x)}{x^2}dx$$

Misalkan: $u = \frac{1}{x} \implies -du = \frac{1}{x^2}dx$

Batas: $x = \frac{2}{\pi} \implies u = \frac{\pi}{2}, \quad x = t \implies u = \frac{1}{t}$

Dengan melakukan substitusi didapat,

$$\lim_{t\to\infty}\int_{\pi/2}^{1/t}-\sin(u)du = \lim_{t\to\infty}\int_{1/t}^{\pi/2}\sin(u)du$$

$$= \lim_{t\to\infty}[-\cos(u)]_{1/t}^{\pi/2}$$

$$= \lim_{t\to\infty}(-\cos(\pi/2)-(-\cos(1/t)))$$

$$= 0 + \cos(0) = 1 \implies \text{Konvergen}$$
