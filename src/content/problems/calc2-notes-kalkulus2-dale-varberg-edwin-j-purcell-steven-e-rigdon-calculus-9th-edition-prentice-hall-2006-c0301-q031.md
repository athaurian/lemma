---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q031"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q031.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, find the length of the indicated curve.

$30xy^3 - y^8 = 15$ between $y = 1$ and $y = 3$.

## Hint

Solve the equation for $x$ as a function of $y$, then use $L = \int_c^d \sqrt{1 + (dx/dy)^2}\,dy$.

## Solution

Solving for $x$:

$$x = \frac{15 + y^8}{30y^3} = \frac{y^5}{30} + \frac{1}{2y^3}.$$

Differentiate $x$ as a function of $y$:

$$\frac{dx}{dy} = \frac{y^4}{6} - \frac{3}{2y^4}.$$

Then

$$1 + \left(\frac{dx}{dy}\right)^2 = 1 + \frac{y^8}{36} - \frac{1}{2} + \frac{9}{4y^8} = \frac{y^8}{36} + \frac{1}{2} + \frac{9}{4y^8} = \left(\frac{y^4}{6} + \frac{3}{2y^4}\right)^2.$$

On $[1,3]$ the expression $\frac{y^4}{6} + \frac{3}{2y^4}$ is positive, so

$$L = \int_1^3 \left(\frac{y^4}{6} + \frac{3}{2y^4}\right)dy = \left[\frac{y^5}{30} - \frac{1}{2y^3}\right]_1^3 = \left(\frac{81}{10} - \frac{1}{54}\right) - \left(\frac{1}{30} - \frac{1}{2}\right).$$

The first bracket is $\frac{2187 - 5}{270} = \frac{2182}{270}$, the second is $-\frac{14}{30} = -\frac{126}{270}$. Hence

$$L = \frac{2182 + 126}{270} = \frac{2308}{270} = \frac{1154}{135} \approx 8.548.$$

\boxed{\frac{1154}{135} \approx 8.548}
