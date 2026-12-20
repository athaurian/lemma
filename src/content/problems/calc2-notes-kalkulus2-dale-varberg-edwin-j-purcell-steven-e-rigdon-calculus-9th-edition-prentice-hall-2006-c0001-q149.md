---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q149"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.2"
paper_slug: "varberg-calculus-9e-ps02"
question_number: 66
question_label: "66"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

Use the Triangle Inequality and the fact that $0 < |a| < |b| \Rightarrow 1/|b| < 1/|a|$ to establish the following chain of inequalities.
$$\left|\frac{1}{x^{2}+3} - \frac{1}{|x|+2}\right| \leq \frac{1}{x^{2}+3} + \frac{1}{|x|+2} \leq \frac{1}{3} + \frac{1}{2}$$

## Hint

Apply part (a) of Problem 65 to the difference, then bound each denominator from below.

## Solution

By Problem 65(a) with $a = \frac{1}{x^{2}+3}$ and $b = \frac{1}{|x|+2}$:
$$\left|\frac{1}{x^{2}+3} - \frac{1}{|x|+2}\right| \leq \frac{1}{x^{2}+3} + \frac{1}{|x|+2}.$$
Since $x^{2}+3 \geq 3$ and $|x|+2 \geq 2$, we get $\frac{1}{x^{2}+3} \leq \frac{1}{3}$ and $\frac{1}{|x|+2} \leq \frac{1}{2}$, which gives the second inequality.
