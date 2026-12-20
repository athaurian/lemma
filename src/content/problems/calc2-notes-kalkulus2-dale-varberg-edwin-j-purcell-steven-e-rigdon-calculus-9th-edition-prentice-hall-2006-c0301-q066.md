---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q066"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q066.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 315)"
rubric_files: []
has_diagram: false
---

## Problem

It requires 0.05 joule (newton-meter) of work to stretch a spring from a length of 8 centimeters to 9 centimeters and another 0.10 joule to stretch it from 9 centimeters to 10 centimeters. Determine the spring constant and find the natural length of the spring.

## Hint

Let $\ell$ be the natural length in centimeters. The work in stretching from length $a$ to length $b$ is $\frac{1}{2}k\left[(b-\ell)^2-(a-\ell)^2\right]$. Write this for both stretches and divide the two equations.

## Solution

Let $\ell$ be the natural length in centimeters and measure work in newton-centimeters. Then $0.05$ J $= 5$ N$\cdot$cm and $0.10$ J $= 10$ N$\cdot$cm. With $k$ in N/cm,

$$\frac{1}{2}k\left[(9-\ell)^2-(8-\ell)^2\right] = \frac{1}{2}k(17-2\ell) = 5,$$

$$\frac{1}{2}k\left[(10-\ell)^2-(9-\ell)^2\right] = \frac{1}{2}k(19-2\ell) = 10.$$

Dividing the second equation by the first gives $\frac{19-2\ell}{17-2\ell} = 2$, which means $19-2\ell = 34-4\ell$ and $\ell = 7.5$ cm. Substituting back, $\frac{1}{2}k(2) = 5$, giving $k = 5$ N/cm $= 500$ N/m.

As a check, stretching from 8 cm to 9 cm gives $\frac{1}{2}(5)(1.5^2-0.5^2) = 5$ N$\cdot$cm, and stretching from 9 cm to 10 cm gives $\frac{1}{2}(5)(2.5^2-1.5^2) = 10$ N$\cdot$cm.

\boxed{k = 5\ \text{N/cm} = 500\ \text{N/m}, \quad \ell = 7.5\ \text{cm}}
