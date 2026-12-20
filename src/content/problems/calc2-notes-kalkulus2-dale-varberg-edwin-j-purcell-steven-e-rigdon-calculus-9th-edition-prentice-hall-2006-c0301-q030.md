---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q030"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q030.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, find the length of the indicated curve.

$x = \frac{y^4}{16} + \frac{1}{2y^2}$ between $y = -3$ and $y = -2$.

Hint: Watch signs; $\sqrt{u^2} = -u$ when $u < 0$.

## Hint

Treat $y$ as the independent variable and use $L = \int_c^d \sqrt{1 + (dx/dy)^2}\,dy$. The square root must match the sign of $y^3/4 + 1/y^3$ on the negative interval.

## Solution

Differentiate $x$ as a function of $y$:

$$\frac{dx}{dy} = \frac{y^3}{4} - \frac{1}{y^3}.$$

Then

$$1 + \left(\frac{dx}{dy}\right)^2 = 1 + \frac{y^6}{16} - \frac{1}{2} + \frac{1}{y^6} = \frac{y^6}{16} + \frac{1}{2} + \frac{1}{y^6} = \left(\frac{y^3}{4} + \frac{1}{y^3}\right)^2.$$

On $[-3,-2]$ the quantity $\frac{y^3}{4} + \frac{1}{y^3}$ is negative (at $y = -2$ it equals $-17/8$), so by the hint

$$\sqrt{1 + \left(\frac{dx}{dy}\right)^2} = -\left(\frac{y^3}{4} + \frac{1}{y^3}\right).$$

Thus

$$L = \int_{-3}^{-2} -\left(\frac{y^3}{4} + \frac{1}{y^3}\right)dy = -\left[\frac{y^4}{16} - \frac{1}{2y^2}\right]_{-3}^{-2}.$$

At $y = -2$ the bracket is $1 - \frac{1}{8} = \frac{7}{8}$, and at $y = -3$ it is $\frac{81}{16} - \frac{1}{18}$. So

$$L = \frac{81}{16} - \frac{1}{18} - \frac{7}{8} = \frac{729 - 8 - 126}{144} = \frac{595}{144} \approx 4.132.$$

\boxed{\frac{595}{144} \approx 4.132}
