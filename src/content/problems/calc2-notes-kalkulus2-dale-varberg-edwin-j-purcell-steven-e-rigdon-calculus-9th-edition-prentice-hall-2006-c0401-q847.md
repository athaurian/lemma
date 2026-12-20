---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q847"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 47
question_label: "8.2 Exercise 47"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q847.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

47. Verify the last statement in Problem 46 by calculating each of the following.

(a) $\lim_{t \to 0} \left(\frac{1}{2} 2^t + \frac{1}{2} 5^t\right)^{1/t}$

(b) $\lim_{t \to 0} \left(\frac{1}{3} 2^t + \frac{2}{3} 5^t\right)^{1/t}$

(c) $\lim_{t \to 0} \left(\frac{1}{10} 2^t + \frac{9}{10} 5^t\right)^{1/t}$

## Hint

Apply the formula from Problem 46 with $x = 2$, $y = 5$ and weights $a$, $b = 1 - a$: the answer is $2^a 5^b$.

## Solution

Problem 46 gives, for $a + b = 1$,
$$\lim_{t \to 0} \left(a x^t + b y^t\right)^{1/t} = x^a y^b$$
In all three parts $x = 2$ and $y = 5$.

**(a)** $a = b = \frac{1}{2}$:
$$2^{1/2} 5^{1/2} = \sqrt{10}$$

**(b)** $a = \frac{1}{3}$, $b = \frac{2}{3}$:
$$2^{1/3} 5^{2/3}$$

**(c)** $a = \frac{1}{10}$, $b = \frac{9}{10}$:
$$2^{1/10} 5^{9/10}$$

$$\boxed{\text{(a) } \sqrt{10} \quad \text{(b) } 2^{1/3} 5^{2/3} \quad \text{(c) } 2^{1/10} 5^{9/10}}$$
