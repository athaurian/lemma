---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q125
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q125.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

If \$375 is put in the bank today, what will it be worth at the end of 2 years if interest is 3.5% and is compounded as specified?

(a) Annually

(b) Monthly

(c) Daily

(d) Continuously

## Hint

Use $A = P(1 + r/m)^{mt}$ with $m = 1, 12, 365$, and $A = Pe^{rt}$ for continuous compounding.

## Solution

With $P = 375$, $r = 0.035$, $t = 2$:
- (a) Annually ($m = 1$): $375(1.035)^2 = 401.71$.
- (b) Monthly ($m = 12$): $375\left(1 + \frac{0.035}{12}\right)^{24} = 402.15$.
- (c) Daily ($m = 365$): $375\left(1 + \frac{0.035}{365}\right)^{730} = 402.19$.
- (d) Continuously: $375e^{0.07} = 402.19$.

More frequent compounding gives slightly more, with daily and continuous agreeing to the cent.
