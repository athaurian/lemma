---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q250"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 7
question_label: "Sample Test 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q250.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-12, evaluate the indicated integrals.

$$\int_0^{\pi} (x + 1)\tan^2(3x^2 + 6x)\sec^2(3x^2 + 6x)\,dx$$

## Hint

Substitute $u = 	an(3x^2 + 6x)$.

## Solution

Let $u = \tan(3x^2 + 6x)$. Then
$$du = \sec^2(3x^2 + 6x)\cdot(6x + 6)\,dx = 6(x + 1)\sec^2(3x^2 + 6x)\,dx,$$
so $(x+1)\sec^2(3x^2+6x)\,dx = \frac{du}{6}$, with $u = 0$ at $x = 0$ and $u = \tan(3\pi^2 + 6\pi)$ at $x = \pi$:
$$\frac16\int_0^{\tan(3\pi^2+6\pi)} u^2\,du = \frac{\tan^3(3\pi^2 + 6\pi)}{18} = \boxed{\frac{\tan^3(3\pi^2)}{18}} \approx 3.978,$$
where the last equality uses the period $\pi$ of $\tan$.
