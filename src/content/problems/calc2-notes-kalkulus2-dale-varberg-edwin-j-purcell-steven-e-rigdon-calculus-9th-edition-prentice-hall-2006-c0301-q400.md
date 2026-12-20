---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q400"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q400.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the region bounded by the curve $y = e^{-x}$ and the line through the points $(0,1)$ and $(1,1/e)$.

## Hint

Write the equation of the secant line, then integrate the difference between the line and the curve from $x = 0$ to $x = 1$.

## Solution

The line through $(0,1)$ and $(1,1/e)$ has slope
$$m = \frac{1/e - 1}{1 - 0} = \frac{1}{e} - 1 = \frac{1-e}{e},$$
so its equation is $y = 1 + \left(\frac{1}{e} - 1\right)x$.

Both functions pass through the endpoints, and $e^{-x}$ is convex, so the curve lies below the line on $(0,1)$. The area is
$$A = \int_0^1 \left[\left(1 + \left(\frac{1}{e}-1\right)x\right) - e^{-x}\right]\,dx.$$
The first part integrates to
$$\left[x + \frac{1}{2}\left(\frac{1}{e}-1\right)x^2\right]_0^1 = 1 + \frac{1}{2}\left(\frac{1}{e}-1\right) = \frac{1}{2} + \frac{1}{2e},$$
and $\int_0^1 e^{-x}\,dx = 1 - \frac{1}{e}$. Hence
$$A = \left(\frac{1}{2} + \frac{1}{2e}\right) - \left(1 - \frac{1}{e}\right) = \frac{3}{2e} - \frac{1}{2} = \frac{3-e}{2e}.$$

$$\boxed{\frac{3-e}{2e}}$$

