---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q267"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q267.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 15–26, find the integrals (see Examples 4, 5, and 6).

$\displaystyle\int_0^3 \frac{x^4}{2x^5 + \pi}\,dx$

## Hint

Substitute $u = 2x^5 + \pi$, so $du = 10x^4\,dx$, and remember the limits.

## Solution

Let $u = 2x^5 + \pi$, $du = 10x^4\,dx$. Then $x^4\,dx = \frac{du}{10}$. When $x = 0$, $u = \pi$, and when $x = 3$, $u = 2 \cdot 243 + \pi = 486 + \pi$. Hence
$$\int_0^3 \frac{x^4}{2x^5 + \pi}\,dx = \frac{1}{10}\int_{\pi}^{486 + \pi} \frac{du}{u} = \frac{1}{10}\left[\ln u\right]_{\pi}^{486 + \pi} = \frac{1}{10}\ln\frac{486 + \pi}{\pi}.$$

Numerically this is about $0.504$.

$$\boxed{\frac{1}{10}\ln\frac{486 + \pi}{\pi}}$$
