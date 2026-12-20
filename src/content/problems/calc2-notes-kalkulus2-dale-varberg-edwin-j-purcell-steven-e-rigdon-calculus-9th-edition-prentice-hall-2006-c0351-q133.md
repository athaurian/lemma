---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q133
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

It will be shown later for small \(x\) that \(\ln(1+x) \approx x\). Use this fact to show that the doubling time for money invested at \(p\) percent compounded annually is about \(70/p\) years.

## Hint

Solve $2 = (1 + p/100)^t$ for $t$ and replace $\ln(1 + p/100)$ by $p/100$.

## Solution

At $p$ percent compounded annually, \$1 grows to $(1 + p/100)^t$ after $t$ years. Doubling means
$$2 = \left(1 + \frac{p}{100}\right)^t \implies t = \frac{\ln 2}{\ln(1 + p/100)}.$$
For small $x = p/100$, $\ln(1+x) \approx x$, so
$$t \approx \frac{\ln 2}{p/100} = \frac{100\ln 2}{p} \approx \frac{69.3}{p} \approx \frac{70}{p} \text{ years}.$$
