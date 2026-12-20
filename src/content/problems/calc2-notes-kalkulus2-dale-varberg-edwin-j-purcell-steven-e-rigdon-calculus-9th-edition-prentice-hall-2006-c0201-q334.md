---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q334"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 16
question_label: "4.2 Exercise 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q334.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, evaluate the definite integrals using the definition, as in Examples 3 and 4.

$$\int_{-10}^{10} (x^2 + x)\,dx$$

## Hint

Use right endpoints $\bar x_i = -10 + 20i/n$; the odd part $x$ integrates to 0 by symmetry.

## Solution

With $\bar x_i = -10 + \frac{20i}{n}$, $\Delta x = \frac{20}{n}$:
$$\sum_{i=1}^n \left(\bar x_i^2 + \bar x_i\right)\Delta x \to \int_{-10}^{10} x^2\,dx + 0 = \frac{2\cdot 10^3}{3} = \frac{2000}{3},$$
because $x$ is odd and its integral over the symmetric interval is $0$. Hence $\boxed{\int_{-10}^{10}(x^2+x)\,dx = \frac{2000}{3}}$.
