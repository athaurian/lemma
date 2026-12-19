---
id: "calc2-quiz-pop-02-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 2 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-02"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-02-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 2.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Genap 2022/2023'."
  - "The formulas are embedded as images in the source PDF and were read from high-resolution page renders."
---

## Problem

Untuk soal nomor 1 dan 2, hitunglah limit di bawah ini dengan ketentuan mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

**1. a.** $$\lim_{x\to\infty} \frac{\ln(4x)}{e^{2x}\sqrt{x}}$$

**b.** $$\lim_{x\to\infty} \frac{\ln(9x)}{e^{3x}\sqrt{x}}$$

## Hint

Both quotients have the indeterminate shape $\frac{\infty}{\infty}$. An exponential grows faster than any power of $x$, and $\ln(cx)$ grows slower than any positive power, so the denominator dominates. Applying l'Hôpital once also works.

## Solution

**Part a.** As $x\to\infty$, both the numerator $\ln(4x)$ and the denominator $e^{2x}\sqrt{x}$ diverge to $\infty$, so l'Hôpital applies. The derivative of the numerator is $\frac{1}{x}$, and by the product rule

$$\frac{d}{dx}\left(e^{2x}\sqrt{x}\right) = e^{2x}\left(2\sqrt{x} + \frac{1}{2\sqrt{x}}\right).$$

Therefore

$$\lim_{x\to\infty} \frac{\ln(4x)}{e^{2x}\sqrt{x}} = \lim_{x\to\infty} \frac{\frac{1}{x}}{e^{2x}\left(2\sqrt{x} + \frac{1}{2\sqrt{x}}\right)} = \lim_{x\to\infty} \frac{1}{e^{2x}\left(2x^{3/2} + \frac{1}{2}x^{1/2}\right)} = \boxed{0}.$$

The last fraction has numerator $1$ and a denominator that grows without bound.

**Part b.** The same computation with $3x$ in the exponent gives

$$\lim_{x\to\infty} \frac{\ln(9x)}{e^{3x}\sqrt{x}} = \lim_{x\to\infty} \frac{\frac{1}{x}}{e^{3x}\left(3\sqrt{x} + \frac{1}{2\sqrt{x}}\right)} = \lim_{x\to\infty} \frac{1}{e^{3x}\left(3x^{3/2} + \frac{1}{2}x^{1/2}\right)} = \boxed{0}.$$
