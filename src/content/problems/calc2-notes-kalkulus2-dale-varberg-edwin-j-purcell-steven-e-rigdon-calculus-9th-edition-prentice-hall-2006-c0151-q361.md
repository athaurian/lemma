---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q361
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 65
question_label: '65'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q361.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 187 / book p. 178)
has_diagram: false
---

## Problem

The XYZ Company manufactures wicker chairs. With its present machines, it has a maximum yearly output of 500 units. If it makes $x$ chairs, it can set a price of $p(x) = 200 - 0.15x$ dollars each and will have a total yearly cost of $C(x) = 5000 + 6x - 0.002x^{2}$ dollars. The company has the opportunity to buy a new machine for 4000 dollars with which the company can make up to an additional 250 chairs per year. The cost function for values of $x$ between 500 and 750 is thus $C(x) = 9000 + 6x - 0.002x^{2}$. Basing your analysis on the profit for the next year, answer the following questions.

(a) Should the company purchase the additional machine?

(b) What should be the level of production?

## Hint

The profit is $P(x) = x(200 - 0.15x) - C(x) = -0.148x^{2} + 194x - C_{0}$, where $C_{0}$ is 5000 or 9000. Compare its maxima on $[0,500]$ and $[500,750]$.

## Solution

The profit is

$$P(x) = x(200 - 0.15x) - C(x) = 200x - 0.15x^{2} - C(x).$$

With the present machines, $C(x) = 5000 + 6x - 0.002x^{2}$ on $[0, 500]$:

$$P(x) = -0.148x^{2} + 194x - 5000, \qquad P'(x) = -0.296x + 194 = 0 \implies x = \frac{194}{0.296} \approx 655.4.$$

Since $P$ is a downward parabola with vertex beyond 500, $P$ increases on $[0,500]$ and

$$P(500) = -0.148(250000) + 97000 - 5000 = 55{,}000\ \text{dollars}.$$

With the new machine, $C(x) = 9000 + 6x - 0.002x^{2}$ on $[500, 750]$:

$$P(x) = -0.148x^{2} + 194x - 9000,$$

whose vertex $x \approx 655.4$ lies in $[500,750]$, with

$$P(655.4) = \frac{194^{2}}{4(0.148)} - 9000 \approx 63{,}574 - 9000 = 54{,}574\ \text{dollars}.$$

This is less than 55,000 dollars, so:

(a) $\boxed{\text{No, the company should not purchase the additional machine.}}$

(b) $\boxed{x = 500\ \text{chairs}}$, with maximum profit 55,000 dollars.
