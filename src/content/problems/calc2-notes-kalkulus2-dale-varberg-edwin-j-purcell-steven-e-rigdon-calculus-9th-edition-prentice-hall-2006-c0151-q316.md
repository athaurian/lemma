---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q316
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q316.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

In Problem 19, suppose that the woman will be picked up by a car that will average 50 miles per hour when she gets to the shore. Then where should she land?

## Hint

Replace the walking speed by 50 miles per hour in the time function of Problem 19.

## Solution

With the car averaging 50 miles per hour, the total time is

$$T(x) = \frac{\sqrt{4 + x^{2}}}{3} + \frac{10 - x}{50}, \qquad 0 \le x \le 10.$$

$$T'(x) = \frac{x}{3\sqrt{4 + x^{2}}} - \frac{1}{50} = 0 \implies 50x = 3\sqrt{4 + x^{2}} \implies 2500x^{2} = 36 + 9x^{2}.$$

So $2491x^{2} = 36$ and

$$\boxed{x = \frac{6}{\sqrt{2491}} \approx 0.12\ \text{miles down the shore from } P},$$

that is, she should land almost directly across from the island. Since $T''(x) > 0$, this gives the least time.
