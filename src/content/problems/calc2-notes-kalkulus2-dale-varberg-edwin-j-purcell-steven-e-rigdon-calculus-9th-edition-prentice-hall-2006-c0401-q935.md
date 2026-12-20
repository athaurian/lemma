---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q935"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 35
question_label: "8.3 Exercise 35"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q935.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The Pareto distribution is often used to model income distribution. Suppose that in some economy the income distribution does follow a Pareto distribution with $k = 3$. Suppose that the mean income is \$20,000.

(a) Find $M$ and $C$.

(b) Find the variance $\sigma^2$.

(c) Find the fraction of income earners who earn more than \$100,000. (*Note:* This is the same as asking what is the probability that a randomly chosen person has an income of more than \$100,000.)

## Hint

Use the mean formula $\mu = \frac{kM}{k-1}$ from Problem 34 to find $M$, then reuse its variance formula.

## Solution

From Problem 34, $C = k$ and the mean is $\mu = \frac{kM}{k-1}$.

(a) With $k = 3$ and $\mu = 20{,}000$:

$$\frac{3M}{2} = 20{,}000 \quad\Rightarrow\quad M = \frac{40{,}000}{3}, \qquad C = 3.$$

(b) From Problem 34, with $k = 3$,

$$\sigma^2 = \frac{kM^2}{(k-2)(k-1)^2} = \frac{3\left(\frac{40{,}000}{3}\right)^2}{1\cdot 4} = \boxed{\frac{400{,}000{,}000}{3}} \approx 1.333\times 10^8.$$

(c) The fraction earning more than $100{,}000$ is

$$\int_{100{,}000}^{\infty} \frac{3M^3}{x^4}\,dx = \frac{M^3}{100{,}000^3} = \left(\frac{40{,}000/3}{100{,}000}\right)^3 = \left(\frac{2}{15}\right)^3 = \boxed{\frac{8}{3375}} \approx 0.00237.$$
