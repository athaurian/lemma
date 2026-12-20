---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q317
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 17
question_label: '17'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

17. Apply Euler's Method to the equation $y' = y$, $y(0) = 1$ with an arbitrary step size $h = 1/N$ where $N$ is a positive integer.

(a) Derive the relationship $y_n = y_0(1+h)^n$.

(b) Explain why $y_N$ is an approximation to $e$.

## Hint

For (a), substitute $f(x,y) = y$ into the Euler recursion and use induction. For (b), note that $x_N = 1$ and compare with the limit that defines $e$.

## Solution

(a) Euler's Method for $y' = y$ is
$$y_{n+1} = y_n + h\,y_n = (1+h)y_n.$$
By induction: $y_1 = (1+h)y_0$, and if $y_n = y_0(1+h)^n$, then
$$y_{n+1} = (1+h)y_n = y_0(1+h)^{n+1}.$$
Hence $y_n = y_0(1+h)^n$ for every $n \ge 0$.

(b) Here $h = \frac{1}{N}$, so $x_N = Nh = 1$, and $y_N$ approximates the value at $x = 1$ of the solution of $y' = y$, $y(0) = 1$, namely $y = e^x$ with $y(1) = e$. Concretely,
$$y_N = y_0\left(1+\frac{1}{N}\right)^N = \left(1+\frac{1}{N}\right)^N,$$
and this is the standard expression that tends to $e$ as $N \to \infty$. Euler's approximation improves as $N$ grows, so $y_N \approx e$.
