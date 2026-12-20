---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q351
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 55
question_label: '55'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q351.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 186 / book p. 177)
has_diagram: false
---

## Problem

The manufacturer of Zbars estimates that 100 units per month can be sold if the unit price is 250 dollars and that sales will increase by 10 units for each 5 dollars decrease in price. Write an expression for the price $p(n)$ and the revenue $R(n)$ if $n$ units are sold in one month, $n \ge 100$.

## Hint

Each additional 10 units lowers the price by 5 dollars, so $p(n) = 250 - \frac{5(n - 100)}{10}$.

## Solution

For $n \ge 100$ units, the price drops by 5 dollars for every 10 units above 100:

$$p(n) = 250 - \frac{5}{10}(n - 100) = 250 - \frac{n - 100}{2} = 300 - \frac{n}{2}.$$

So

$$\boxed{p(n) = 300 - \frac{n}{2}},$$

and the revenue is

$$\boxed{R(n) = n\,p(n) = 300n - \frac{n^{2}}{2}}.$$
