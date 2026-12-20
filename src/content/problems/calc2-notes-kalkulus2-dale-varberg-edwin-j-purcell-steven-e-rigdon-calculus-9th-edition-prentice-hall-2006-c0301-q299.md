---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q299"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 53
question_label: "53"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q299.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

The region bounded by $y = (x^2 + 4)^{-1}$, $y = 0$, $x = 1$, and $x = 4$, is revolved about the $y$-axis, generating a solid. Find its volume.

## Hint

Use cylindrical shells: at distance $x$ from the axis the height is $\frac{1}{x^2 + 4}$.

## Solution

A shell at radius $x$, with height $\frac{1}{x^2 + 4}$ and thickness $dx$, has volume $2\pi x \cdot \frac{1}{x^2 + 4}\,dx$. Hence
$$V = 2\pi\int_1^4 \frac{x}{x^2 + 4}\,dx.$$

Let $u = x^2 + 4$, $du = 2x\,dx$:
$$V = \pi\int_5^{20} \frac{du}{u} = \pi\left[\ln u\right]_5^{20} = \pi(\ln 20 - \ln 5) = \pi\ln 4 = 2\pi\ln 2.$$

$$\boxed{V = 2\pi\ln 2}$$
