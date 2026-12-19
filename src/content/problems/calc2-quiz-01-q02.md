---
id: "calc2-quiz-01-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 1 Kalkulus 2 (13 Feb 2026) - Paket A"
paper_slug: "calc2-quiz-01-a"
question_number: 2
question_label: "1b"
points: 35
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 1 Paket A.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 1 Paket A.pdf (p. 1)"
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 1 Paket A.pdf (p. 2)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source. It prints the problem statement above its solution, and the Problem section is recovered from it."
  - "Paket A and Paket B are two versions (Kode Soal) of one quiz. Each is filed as its own paper."
  - "Academic year and term inferred from the printed date (13 Feb 2026) as 2025/2026 Even."
---

## Problem

Gunakan Aturan Lhopital untuk menghitung nilai limit berikut!

$$\lim_{x \to \infty} (1 + 7x^{2})^{\frac{1}{\ln 3x}}$$

## Hint

Take the natural logarithm of the expression and evaluate the exponent limit $\frac{\ln(1+7x^{2})}{\ln 3x}$ with L'Hôpital's rule.

## Solution

Let $y = (1 + 7x^{2})^{\frac{1}{\ln 3x}}$. Then

$$\ln y = \frac{\ln(1 + 7x^{2})}{\ln 3x}.$$

As $x \to \infty$ both $\ln(1 + 7x^{2})$ and $\ln 3x$ grow without bound, so L'Hôpital's rule applies:

$$\lim_{x \to \infty} \ln y = \lim_{x \to \infty} \frac{\frac{14x}{1 + 7x^{2}}}{\frac{1}{x}} = \lim_{x \to \infty} \frac{14x^{2}}{1 + 7x^{2}} = \lim_{x \to \infty} \frac{14}{\frac{1}{x^{2}} + 7} = \frac{14}{7} = 2.$$

Since the exponential is continuous, $y \to e^{2}$. So the limit is $e^{2}$.

## Rubric Notes

Point weight printed in the source: 35 points.

Official solution, verbatim (math in KaTeX):

Recall:

$$\lim_{x\to\infty}(1+7x^2)^{\frac{1}{\ln(3x)}} = e^{\lim_{x\to\infty}\ln(1+7x^2)\frac{1}{\ln(3x)}} = e^L$$

Maka,

$$L = \lim_{x\to\infty}\frac{1}{\ln 3x}\ln(1+7x^2)$$

$$= \lim_{x\to\infty}\frac{\ln(1+7x^2)}{\ln 3x}, \quad \text{Apply Lhopital}$$

$$= \lim_{x\to\infty}\frac{\frac{14x}{1+7x^2}}{\frac{3}{3x}}$$

$$= \lim_{x\to\infty}\frac{\frac{14x}{1+7x^2}}{\frac{1}{x}}$$

$$= \lim_{x\to\infty}\frac{14x^2}{1+7x^2}$$

$$= \lim_{x\to\infty}\frac{14x^2}{x^2(\frac{1}{x^2}+7)}$$

$$= \lim_{x\to\infty}\frac{14}{\frac{1}{x^2}+7}$$

$$L = 2$$

Sehingga didapat,

$$\lim_{x\to\infty}(1+7x^2)^{\frac{1}{\ln(3x)}} = e^L = e^2$$
