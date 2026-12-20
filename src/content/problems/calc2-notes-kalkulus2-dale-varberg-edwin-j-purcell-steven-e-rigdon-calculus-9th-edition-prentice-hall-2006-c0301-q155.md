---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q155"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q155.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

A continuous random variable $X$ is said to have a **uniform distribution** on the interval $[a, b]$ if the PDF has the form

$$f(x) = \begin{cases} \frac{1}{b - a}, & \text{if } a \le x \le b \\ 0, & \text{otherwise} \end{cases}$$

(a) Find the probability that the value of $X$ is closer to $a$ than it is to $b$.

(b) Find the expected value of $X$.

(c) Find the CDF of $X$.

## Hint

The point exactly halfway between $a$ and $b$ is $(a+b)/2$, and being closer to $a$ means lying below that midpoint. For (c), integrate the constant density from $a$ to $x$.

## Solution

(a) The value $X$ is closer to $a$ than to $b$ exactly when $X < \frac{a+b}{2}$. Since the density is constant on $[a, b]$,
$$P\left(X < \frac{a+b}{2}\right) = \frac{\frac{a+b}{2} - a}{b - a} = \frac{(b-a)/2}{b-a} = \frac{1}{2}.$$

(b) 
$$E(X) = \int_a^b x\cdot\frac{1}{b-a}\,dx = \frac{1}{b-a}\left[\frac{x^2}{2}\right]_a^b = \frac{b^2 - a^2}{2(b-a)} = \frac{a + b}{2}.$$
This is the midpoint of the interval, as symmetry requires.

(c) For $a \le x \le b$,
$$F(x) = \int_a^x \frac{1}{b-a}\,dt = \frac{x - a}{b-a}.$$
Thus
$$F(x) = \begin{cases} 0, & x < a \\ \frac{x - a}{b - a}, & a \le x \le b \\ 1, & x > b \end{cases}$$

$$\boxed{(a)\ \frac{1}{2} \qquad (b)\ \frac{a+b}{2} \qquad (c)\ F(x) = \begin{cases} 0, & x < a \\ \frac{x-a}{b-a}, & a \le x \le b \\ 1, & x > b \end{cases}}$$
