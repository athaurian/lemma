---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q026"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q026.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, find the length of the indicated curve.

$y = 4x^{3/2}$ between $x = 1/3$ and $x = 5$.

## Hint

Use the arc length formula $L = \int_a^b \sqrt{1 + (y')^2}\,dx$. Here $1 + (y')^2$ is linear in $x$, so the integral is elementary.

## Solution

Differentiate: $y' = 6x^{1/2}$, so $(y')^2 = 36x$ and

$$L = \int_{1/3}^{5} \sqrt{1 + 36x}\,dx.$$

With $u = 1 + 36x$ and $du = 36\,dx$ the limits become $u = 13$ and $u = 181$:

$$L = \frac{1}{36}\int_{13}^{181} u^{1/2}\,du = \frac{1}{36}\cdot\frac{2}{3}\left[u^{3/2}\right]_{13}^{181} = \frac{1}{54}\left(181^{3/2} - 13^{3/2}\right).$$

Since $181^{3/2} = 181\sqrt{181}$ and $13^{3/2} = 13\sqrt{13}$,

$$L = \frac{181\sqrt{181} - 13\sqrt{13}}{54} \approx 44.227.$$

\boxed{\frac{181\sqrt{181} - 13\sqrt{13}}{54} \approx 44.227}
